import { SignJWT, jwtVerify } from 'jose';
import type { Request, Response } from 'express';

const secretKey = process.env.JWT_SECRET || 'super_secret_key';
const secret = new TextEncoder().encode(secretKey);

export interface Session {
    userId: number;
    username: string;
}

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    maxAge: 60 * 60 * 24 * 7, // 7 hari
    path: '/',
};

export async function createSession(res: Response, userId: number, username: string) {
    const jwt = await new SignJWT({ userId, username })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(secret);

    res.cookie('session', jwt, COOKIE_OPTIONS);
}

export async function getSession(req: Request): Promise<Session | null> {
    const token = req.cookies?.session;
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

export async function destroySession(res: Response) {
    res.clearCookie('session', { path: '/' });
}
