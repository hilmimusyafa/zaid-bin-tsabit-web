import { Hono } from 'hono';
import bcrypt from 'bcryptjs';
import { sql } from '../lib/db';
import { createSession, destroySession, getSession } from '../lib/auth';

const app = new Hono();

// POST /api/auth/login — redirect('/admin') pada versi lama digantikan navigate('/admin') di client.
app.post('/login', async (c) => {
    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!username || !password) {
        return c.json({ error: 'Username dan password harus diisi.' }, 400);
    }

    try {
        const users = await sql`SELECT * FROM users WHERE username = ${username}`;

        if (users.length === 0) {
            return c.json({ error: 'Username atau password salah.' }, 401);
        }

        const user = users[0];
        const isValidPassword = await bcrypt.compare(password, user.hashed_password as string);

        if (!isValidPassword) {
            return c.json({ error: 'Username atau password salah.' }, 401);
        }

        await createSession(c, user.id as number, user.username as string);
    } catch (error) {
        console.error('Login error:', error);
        return c.json({ error: 'Terjadi kesalahan pada server.' }, 500);
    }

    return c.json({ success: true });
});

// POST /api/auth/logout
app.post('/logout', async (c) => {
    await destroySession(c);
    return c.json({ success: true });
});

// GET /api/auth/session — session atau null
app.get('/session', async (c) => {
    const session = await getSession(c);
    return c.json(session);
});

export default app;
