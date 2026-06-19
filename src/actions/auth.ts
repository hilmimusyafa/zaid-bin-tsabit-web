'use server';

import { sql } from '../lib/db';
import bcrypt from 'bcryptjs';
import { createSession, destroySession } from '../lib/auth';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (!username || !password) {
        return { error: 'Username dan password harus diisi.' };
    }

    try {
        const users = await sql`SELECT * FROM users WHERE username = ${username}`;
        
        if (users.length === 0) {
        return { error: 'Username atau password salah.' };
        }

        const user = users[0];
        const isValidPassword = await bcrypt.compare(password, user.hashed_password);

        if (!isValidPassword) {
        return { error: 'Username atau password salah.' };
        }

        await createSession(user.id, user.username);
    } catch (error) {
        console.error('Login error:', error);
        return { error: 'Terjadi kesalahan pada server.' };
    }

    redirect('/admin');
}

export async function logoutAction() {
    await destroySession();
    redirect('/admin/login');
}