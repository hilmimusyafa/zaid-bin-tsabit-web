import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { sql } from '../lib/db';
import { createSession, destroySession, getSession } from '../lib/auth';

const router = Router();

// POST /api/auth/login — ported dari src/actions/auth.ts loginAction
// redirect('/admin') pada versi lama digantikan navigate('/admin') di client.
router.post('/login', async (req, res) => {
    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!username || !password) {
        return res.status(400).json({ error: 'Username dan password harus diisi.' });
    }

    try {
        const users = await sql`SELECT * FROM users WHERE username = ${username}`;

        if (users.length === 0) {
            return res.status(401).json({ error: 'Username atau password salah.' });
        }

        const user = users[0];
        const isValidPassword = await bcrypt.compare(password, user.hashed_password);

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Username atau password salah.' });
        }

        await createSession(res, user.id, user.username);
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
    }

    return res.json({ success: true });
});

// POST /api/auth/logout — ported dari src/actions/auth.ts logoutAction
router.post('/logout', async (_req, res) => {
    await destroySession(res);
    return res.json({ success: true });
});

// GET /api/auth/session — ported dari src/actions/users.ts checkSession
router.get('/session', async (req, res) => {
    const session = await getSession(req);
    return res.json(session);
});

export default router;
