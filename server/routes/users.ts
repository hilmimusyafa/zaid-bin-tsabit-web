import { Router } from 'express';
import { sql } from '../lib/db';
import bcrypt from 'bcryptjs';
import { getSession } from '../lib/auth';

const router = Router();

function requireSessionMessage(res: import('express').Response): boolean {
    res.status(401).json({ error: 'Sesi tidak valid. Silakan login ulang.' });
    return false;
}

// GET /api/users — ported dari getUsers
router.get('/', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const users = await sql`
        SELECT id, username, created_at
        FROM users
        ORDER BY created_at DESC
    `;
    return res.json(users);
});

// GET /api/users/count — ported dari getUserCount
router.get('/count', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const result = await sql`SELECT COUNT(*) as count FROM users`;
    return res.json(parseInt(result[0].count));
});

// POST /api/users/seed — ported dari seedUser
router.post('/seed', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const username = process.env.SEEDING_USERNAME;
    const password = process.env.SEEDING_PASSWORD;

    if (!username || !password) {
        console.warn('SEEDING_USERNAME atau SEEDING_PASSWORD tidak ditemukan di ENV');
        return res.json({ success: false });
    }

    try {
        const existingUsers = await sql`SELECT COUNT(*) as count FROM users`;
        const userCount = parseInt(existingUsers[0].count);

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
        return res.json({ success: false });
    }

    return res.json({ success: true });
});

// POST /api/users — ported dari addUser
router.post('/', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const confirmPassword = typeof req.body?.confirmPassword === 'string' ? req.body.confirmPassword : '';

    if (!username || !password || !confirmPassword) {
        return res.status(400).json({ error: 'Semua field harus diisi.' });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ error: 'Password dan konfirmasi password tidak cocok.' });
    }

    if (password.length < 6) {
        return res.status(400).json({ error: 'Password minimal 6 karakter.' });
    }

    try {
        const existingUser = await sql`
            SELECT id FROM users WHERE username = ${username}
        `;

        if (existingUser.length > 0) {
            return res.status(400).json({ error: 'Username sudah digunakan.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await sql`
            INSERT INTO users (username, hashed_password)
            VALUES (${username}, ${hashedPassword})
        `;

        return res.json({ success: true });
    } catch (error) {
        console.error('Error adding user:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat menambahkan user.' });
    }
});

// PUT /api/users/:id — ported dari editUser
router.put('/:id', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const userId = req.params.id;
    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const confirmPassword = typeof req.body?.confirmPassword === 'string' ? req.body.confirmPassword : '';

    if (!userId || !username) {
        return res.status(400).json({ error: 'Username harus diisi.' });
    }

    // Jika password diisi, validasi
    if (password || confirmPassword) {
        if (password !== confirmPassword) {
            return res.status(400).json({ error: 'Password dan konfirmasi password tidak cocok.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password minimal 6 karakter.' });
        }
    }

    try {
        // Cek apakah username sudah digunakan oleh user lain
        const existingUser = await sql`
            SELECT id FROM users WHERE username = ${username} AND id != ${parseInt(userId)}
        `;

        if (existingUser.length > 0) {
            return res.status(400).json({ error: 'Username sudah digunakan oleh user lain.' });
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

        return res.json({ success: true });
    } catch (error) {
        console.error('Error editing user:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat mengedit user.' });
    }
});

// DELETE /api/users/:id — ported dari deleteUser
router.delete('/:id', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const userId = parseInt(req.params.id);

    if (!userId) {
        return res.status(400).json({ error: 'User ID tidak valid.' });
    }

    try {
        // Proteksi Bunuh Diri (Self-Deletion)
        if (session.userId === userId) {
            return res.status(400).json({ error: 'Tidak dapat menghapus akun Anda sendiri.' });
        }

        // Proteksi Last Man Standing
        const userCount = await sql`SELECT COUNT(*) as count FROM users`;
        if (parseInt(userCount[0].count) <= 1) {
            return res.status(400).json({ error: 'Tidak dapat menghapus user terakhir. Minimal harus ada 1 user.' });
        }

        await sql`DELETE FROM users WHERE id = ${userId}`;
        return res.json({ success: true });
    } catch (error) {
        console.error('Error deleting user:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat menghapus user.' });
    }
});

export default router;
