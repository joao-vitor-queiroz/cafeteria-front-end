import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import type { AuthUser } from '@/types/auth';

export const AUTH_SESSION_COOKIE = 'cafeteria-session';

export interface ParseUser {
  objectId: string;
  username?: string;
  email?: string;
  name?: string;
  sessionToken?: string;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function toAuthUser(user: ParseUser): AuthUser {
  return {
    id: user.objectId,
    name: user.name?.trim() || user.username || user.email || 'Cliente',
    email: user.email ?? user.username ?? '',
  };
}

export async function getSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(AUTH_SESSION_COOKIE)?.value;
}

export function setSessionCookie(response: NextResponse, sessionToken: string): void {
  response.cookies.set(AUTH_SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(AUTH_SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}
