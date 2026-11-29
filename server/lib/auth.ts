import { SignJWT, jwtVerify } from 'jose';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import type { Context } from 'hono';

const secretKey = process.env.JWT_SECRET || 'super_secret_key';
const secret = new TextEncoder().encode(secretKey);

export interface Session {
    userId: number;
    username: string;
}

// HTTPS-only cookie: production klasik + serverless (Netlify/Vercel)
const isSecureCookie =
    process.env.NODE_ENV === 'production' ||
    Boolean(process.env.NETLIFY) ||
    Boolean(process.env.VERCEL);

export async function createSession(c: Context, userId: number, username: string) {
    const jwt = await new SignJWT({ userId, username })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(secret);

    setCookie(c, 'session', jwt, {
        httpOnly: true,
        secure: isSecureCookie,
        sameSite: 'Lax',
        maxAge: 60 * 60 * 24 * 7, // 7 hari
        path: '/',
    });
}

export async function getSession(c: Context): Promise<Session | null> {
    const token = getCookie(c, 'session');
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, secret);
        return {
        userId: payload.userId as number,
        username: payload.username as string,
        };
    } catch {
        return null;
    }
}

export async function destroySession(c: Context) {
    deleteCookie(c, 'session', { path: '/' });
}
