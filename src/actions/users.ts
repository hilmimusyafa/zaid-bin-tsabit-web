'use server';

import { sql } from '../lib/db';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession } from '../lib/auth';
import { cookies } from 'next/dist/server/request/cookies';
import { jwtVerify } from 'jose/jwt/verify';

export async function getUsers() {
    const users = await sql`
        SELECT id, username, created_at 
        FROM users 
        ORDER BY created_at DESC
    `;
    return users;
}

export async function getUserCount() {
    const result = await sql`SELECT COUNT(*) as count FROM users`;
    return parseInt(result[0].count);
    }

    export async function seedUser() {
    const username = process.env.SEEDING_USERNAME;
    const password = process.env.SEEDING_PASSWORD;

    if (!username || !password) {
        console.warn('SEEDING_USERNAME atau SEEDING_PASSWORD tidak ditemukan di ENV');
        return;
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
    }
    }

    export async function addUser(formData: FormData) {
    const session = await getSession();
    if (!session) redirect('/admin/login');

    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (!username || !password || !confirmPassword) {
        return { error: 'Semua field harus diisi.' };
    }

    if (password !== confirmPassword) {
        return { error: 'Password dan konfirmasi password tidak cocok.' };
    }

    if (password.length < 6) {
        return { error: 'Password minimal 6 karakter.' };
    }

    try {
        const existingUser = await sql`
        SELECT id FROM users WHERE username = ${username}
        `;

        if (existingUser.length > 0) {
        return { error: 'Username sudah digunakan.' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await sql`
        INSERT INTO users (username, hashed_password)
        VALUES (${username}, ${hashedPassword})
        `;

        revalidatePath('/admin/users');
        return { success: true };
    } catch (error) {
        console.error('Error adding user:', error);
        return { error: 'Terjadi kesalahan saat menambahkan user.' };
    }
    }

    export async function editUser(formData: FormData) {
    const session = await getSession();
    if (!session) redirect('/admin/login');

    const userId = formData.get('userId') as string;
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (!userId || !username) {
        return { error: 'Username harus diisi.' };
    }

    // Jika password diisi, validasi
    if (password || confirmPassword) {
        if (password !== confirmPassword) {
        return { error: 'Password dan konfirmasi password tidak cocok.' };
        }
        if (password.length < 6) {
        return { error: 'Password minimal 6 karakter.' };
        }
    }

    try {
        // Cek apakah username sudah digunakan oleh user lain
        const existingUser = await sql`
        SELECT id FROM users WHERE username = ${username} AND id != ${parseInt(userId)}
        `;

        if (existingUser.length > 0) {
        return { error: 'Username sudah digunakan oleh user lain.' };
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

        revalidatePath('/admin/users');
        return { success: true };
    } catch (error) {
        console.error('Error editing user:', error);
        return { error: 'Terjadi kesalahan saat mengedit user.' };
    }
}

export async function deleteUser(formData: FormData) {
    const session = await getSession();
    if (!session) redirect('/admin/login');

    const userId = parseInt(formData.get('userId') as string);

    if (!userId) {
        return { error: 'User ID tidak valid.' };
    }

    try {
        // Proteksi Bunuh Diri (Self-Deletion)
        if (session.userId === userId) {
        return { error: 'Tidak dapat menghapus akun Anda sendiri.' };
        }

        // Proteksi Last Man Standing
        const userCount = await getUserCount();
        if (userCount <= 1) {
        return { error: 'Tidak dapat menghapus user terakhir. Minimal harus ada 1 user.' };
        }

        await sql`DELETE FROM users WHERE id = ${userId}`;
        revalidatePath('/admin/users');
        return { success: true };
    } catch (error) {
        console.error('Error deleting user:', error);
        return { error: 'Terjadi kesalahan saat menghapus user.' };
    }
}

export async function checkSession() {
    const cookieStore = await cookies();
    const token = cookieStore.get('session')?.value;

    if (!token) return null;

    const secretKey = process.env.JWT_SECRET || 'super_secret_key';
    const secret = new TextEncoder().encode(secretKey);

    try {
        const { payload } = await jwtVerify(token, secret);
        return {
        userId: payload.userId as number,
        username: payload.username as string,
        };
    } catch (err) {
        return null;
    }
}