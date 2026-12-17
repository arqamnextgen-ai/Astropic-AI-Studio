import crypto from 'crypto';
import { getDb, saveDb, ApiKeyRecord } from './db';
import { Request, Response, NextFunction } from 'express';

export function generateApiKey(name: string, env: 'live' | 'test' = 'live', scopes: string[] = ['*']): { rawKey: string; record: ApiKeyRecord } {
  const randomBytes = crypto.randomBytes(24).toString('hex');
  const rawKey = `astropic_${env}_${randomBytes}`;
  const keyHash = crypto.createHash('sha256').update(rawKey).digest('hex');
  const keyMasked = `astropic_${env}_${randomBytes.substring(0, 4)}...${randomBytes.substring(randomBytes.length - 4)}`;

  const record: ApiKeyRecord = {
    id: `key_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    name,
    keyMasked,
    keyHash,
    scopes: scopes.length === 0 ? ['*'] : scopes,
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
    status: 'active',
    rateLimitPerMinute: env === 'live' ? 1200 : 300
  };

  const db = getDb();
  db.apiKeys.push(record);
  saveDb(db);

  return { rawKey, record };
}

export function revokeApiKey(keyId: string): boolean {
  const db = getDb();
  const key = db.apiKeys.find(k => k.id === keyId);
  if (!key) return false;
  key.status = 'revoked';
  saveDb(db);
  return true;
}

// In-memory sliding window rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function authenticateApiKey(req: Request, res: Response, next: NextFunction): void {
  // Allow internal or browser studio calls to pass
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    // If request comes from the local studio web app without a custom key, allow default studio developer session
    (req as any).user = { id: 'usr_dev_studio', role: 'developer' };
    return next();
  }

  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

  const db = getDb();
  const keyRecord = db.apiKeys.find(k => k.keyHash === tokenHash && k.status === 'active');

  if (!keyRecord) {
    res.status(401).json({ error: 'Unauthorized: Invalid or revoked ASTROPIC API Key.' });
    return;
  }

  // Rate Limiting Check
  const now = Date.now();
  const keyRate = rateLimitMap.get(keyRecord.id) || { count: 0, resetTime: now + 60000 };
  if (now > keyRate.resetTime) {
    keyRate.count = 1;
    keyRate.resetTime = now + 60000;
  } else {
    keyRate.count++;
    if (keyRate.count > keyRecord.rateLimitPerMinute) {
      res.status(429).json({ error: 'Too Many Requests: Rate limit exceeded. Try again in 60s.' });
      return;
    }
  }
  rateLimitMap.set(keyRecord.id, keyRate);

  // Update last used timestamp
  keyRecord.lastUsedAt = new Date().toISOString();
  saveDb(db);

  (req as any).apiKey = keyRecord;
  next();
}
