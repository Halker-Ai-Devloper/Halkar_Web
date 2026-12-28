import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { getStore, persistStore } from './store.ts';
import type { AdminUser } from '../src/types/index.ts';

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

interface SessionRecord {
  user: AdminUser;
  expiresAt: number;
}

const sessions = new Map<string, SessionRecord>();

function cleanupExpiredSessions(): void {
  const now = Date.now();
  for (const [token, session] of sessions.entries()) {
    if (session.expiresAt <= now) {
      sessions.delete(token);
    }
  }
}

export function hashPassword(password: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

export function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getEnvAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || '').trim();
}

export function getEnvAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || 'admin@halkaraidev.org').trim().toLowerCase();
}

export function isEnvManaged(): boolean {
  return getEnvAdminPassword().length > 0;
}

export function isSetupRequired(): boolean {
  if (isEnvManaged()) return false;
  const store = getStore();
  return !store.adminCredential;
}

export function createSession(user: AdminUser): string {
  cleanupExpiredSessions();
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, {
    user,
    expiresAt: Date.now() + SESSION_TTL_MS,
  });
  return token;
}

export function getSessionFromRequest(req: Request): AdminUser | null {
  cleanupExpiredSessions();
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  if (!token) return null;
  const record = sessions.get(token);
  if (!record || record.expiresAt <= Date.now()) {
    sessions.delete(token);
    return null;
  }
  return record.user;
}

export function revokeSessionFromRequest(req: Request): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return;
  const token = header.slice('Bearer '.length).trim();
  if (token) sessions.delete(token);
}

export function claimInitialAdmin(email: string, password: string): AdminUser {
  const store = getStore();
  if (isEnvManaged()) {
    throw new Error('Admin account is managed by environment variables.');
  }
  if (store.adminCredential) {
    throw new Error('Admin account has already been claimed.');
  }
  const { salt, hash } = hashPassword(password);
  const claimedAt = new Date().toISOString();
  store.adminCredential = {
    email: email.trim().toLowerCase(),
    passwordHash: hash,
    salt,
    role: 'SUPER_ADMIN',
    claimedAt,
  };
  persistStore(store);
  return {
    email: store.adminCredential.email,
    role: 'SUPER_ADMIN',
    claimedAt,
  };
}

export function authenticateAdmin(email: string, password: string): AdminUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  const envPass = getEnvAdminPassword();
  if (envPass) {
    const envEmail = getEnvAdminEmail();
    if (
      timingSafeStringEqual(normalizedEmail, envEmail) &&
      timingSafeStringEqual(password, envPass)
    ) {
      return {
        email: envEmail,
        role: 'SUPER_ADMIN',
        claimedAt: new Date().toISOString(),
      };
    }
    return null;
  }

  const store = getStore();
  const cred = store.adminCredential;
  if (!cred) return null;
  if (!timingSafeStringEqual(normalizedEmail, cred.email)) return null;
  if (!verifyPassword(password, cred.salt, cred.passwordHash)) return null;
  return {
    email: cred.email,
    role: cred.role,
    claimedAt: cred.claimedAt,
  };
}

export interface AuthenticatedRequest extends Request {
  adminUser?: AdminUser;
}

export function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const user = getSessionFromRequest(req);
  if (!user) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }
  req.adminUser = user;
  next();
}
