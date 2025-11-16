import { RateLimiterMemory } from 'rate-limiter-flexible';
import crypto from 'crypto';
import { CONFIG } from '../config';

const rateLimiter = new RateLimiterMemory({
  keyPrefix: 'solquill_api_limit',
  points: CONFIG.RATE_LIMIT_MAX_REQUESTS,
  duration: Math.floor(CONFIG.RATE_LIMIT_WINDOW_MS / 1000),
});

export class SecurityManager {
  static async checkRateLimit(key: string): Promise<boolean> {
    try {
      await rateLimiter.consume(key);
      return true;
    } catch {
      return false;
    }
  }

  static generatePaymentMemo(identifier: string, sessionId: string): string {
    const nonce = crypto.randomBytes(8).toString('hex');
    const timestamp = Date.now();
    return `SOLQUILL_WEB_${identifier}_${sessionId}_${timestamp}_${nonce}`;
  }

  static verifyPaymentAmount(sent: number, expected: number, tolerance: number = 0.01): boolean {
    return Math.abs(sent - expected) <= tolerance;
  }
}

export const securityMiddleware = async (req: any, res: any, next: any) => {
  const clientIp = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  
  if (!await SecurityManager.checkRateLimit(clientIp)) {
    return res.status(429).json({ error: 'Rate limit exceeded' });
  }

  // Add security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  next();
};