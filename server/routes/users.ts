import { Hono } from 'hono';
import { sql } from '../lib/db';
import bcrypt from 'bcryptjs';
import { getSession } from '../lib/auth';

const app = new Hono();

// GET /api/users
app.get('/', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const users = await sql`
        SELECT id, username, created_at
        FROM users
        ORDER BY created_at DESC
    `;
    return c.json(users);
});

// GET /api/users/count
app.get('/count', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const result = await sql`SELECT COUNT(*) as count FROM users`;
    return c.json(parseInt(result[0].count as string));
});

// POST /api/users/seed — ported dari seedUser
app.post('/seed', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const username = process.env.SEEDING_USERNAME;
    const password = process.env.SEEDING_PASSWORD;

    if (!username || !password) {
        console.warn('SEEDING_USERNAME atau SEEDING_PASSWORD tidak ditemukan di ENV');
        return c.json({ success: false });
    }

    try {
        const existingUsers = await sql`SELECT COUNT(*) as count FROM users`;
        const userCount = parseInt(existingUsers[0].count as string);

        if (userCount === 0) {
            const hashedPassword = await bcrypt.hash(password, 10);
            await sql`
                INSERT INTO users (username, hashed_password)
                VALUES (${username}, ${hashedPassword})
            `;
            console.log(`User seeding berhasil: ${username}`);
        }
    } catch (error) {
        console.error('Error seeding user:', error);
        return c.json({ success: false });
    }

    return c.json({ success: true });
});

// POST /api/users — ported dari addUser
app.post('/', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

    if (!username || !password || !confirmPassword) {
        return c.json({ error: 'Semua field harus diisi.' }, 400);
    }

    if (password !== confirmPassword) {
        return c.json({ error: 'Password dan konfirmasi password tidak cocok.' }, 400);
    }

    if (password.length < 6) {
        return c.json({ error: 'Password minimal 6 karakter.' }, 400);
    }

    try {
        const existingUser = await sql`
            SELECT id FROM users WHERE username = ${username}
        `;

        if (existingUser.length > 0) {
            return c.json({ error: 'Username sudah digunakan.' }, 400);
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await sql`
            INSERT INTO users (username, hashed_password)
            VALUES (${username}, ${hashedPassword})
        `;

        return c.json({ success: true });
    } catch (error) {
        console.error('Error adding user:', error);
        return c.json({ error: 'Terjadi kesalahan saat menambahkan user.' }, 500);
    }
});

// PUT /api/users/:id — ported dari editUser
app.put('/:id', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const userId = c.req.param('id');
    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

    if (!userId || !username) {
        return c.json({ error: 'Username harus diisi.' }, 400);
    }

    // Jika password diisi, validasi
    if (password || confirmPassword) {
        if (password !== confirmPassword) {
            return c.json({ error: 'Password dan konfirmasi password tidak cocok.' }, 400);
        }
        if (password.length < 6) {
            return c.json({ error: 'Password minimal 6 karakter.' }, 400);
        }
    }

    try {
        // Cek apakah username sudah digunakan oleh user lain
        const existingUser = await sql`
            SELECT id FROM users WHERE username = ${username} AND id != ${parseInt(userId)}
        `;

        if (existingUser.length > 0) {
            return c.json({ error: 'Username sudah digunakan oleh user lain.' }, 400);
        }

        if (password) {
            // Update username dan password
            const hashedPassword = await bcrypt.hash(password, 10);
            await sql`
                UPDATE users
                SET username = ${username}, hashed_password = ${hashedPassword}
                WHERE id = ${parseInt(userId)}
            `;
        } else {
            // Update username saja
            await sql`
                UPDATE users
                SET username = ${username}
                WHERE id = ${parseInt(userId)}
            `;
        }

        return c.json({ success: true });
    } catch (error) {
        console.error('Error editing user:', error);
        return c.json({ error: 'Terjadi kesalahan saat mengedit user.' }, 500);
    }
});

// DELETE /api/users/:id — ported dari deleteUser
app.delete('/:id', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const userId = parseInt(c.req.param('id'));

    if (!userId) {
        return c.json({ error: 'User ID tidak valid.' }, 400);
    }

    try {
        // Proteksi Bunuh Diri (Self-Deletion)
        if (session.userId === userId) {
            return c.json({ error: 'Tidak dapat menghapus akun Anda sendiri.' }, 400);
        }

        // Proteksi Last Man Standing
        const userCount = await sql`SELECT COUNT(*) as count FROM users`;
        if (parseInt(userCount[0].count as string) <= 1) {
            return c.json({ error: 'Tidak dapat menghapus user terakhir. Minimal harus ada 1 user.' }, 400);
        }

        await sql`DELETE FROM users WHERE id = ${userId}`;
        return c.json({ success: true });
    } catch (error) {
        console.error('Error deleting user:', error);
        return c.json({ error: 'Terjadi kesalahan saat menghapus user.' }, 500);
    }
});

export default app;
