import express from 'express';
import { GivebackManager } from '../services/giveback';
import { SecurityManager } from '../middleware/security';
import { CONFIG } from '../config';
import { PaymentManager } from '../services/payment';

const router = express.Router();
const giveback = new GivebackManager();
const paymentManager = new PaymentManager();

// Calculate $0.10 in SOL
router.get('/cost', async (req, res) => {
  try {
    const amountSol = await paymentManager.convertUsdToSol(0.10);
    res.json({ amountSol, amountUsd: 0.10 });
  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate cost' });
  }
});

// Submit wallet entry
router.post('/submit', async (req, res) => {
  try {
    const { wallet, paymentMemo } = req.body;
    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';

    // Rate limit by IP
    if (!await SecurityManager.checkRateLimit(ip)) {
      return res.status(429).json({ error: 'Rate limit exceeded' });
    }

    // Anti-cheat check
    const status = await giveback.canSubmit(ip, wallet);
    if (!status.canSubmit) {
      return res.status(400).json({ error: status.error });
    }

    // Submit to canister
    const result = await giveback.submitEntry(wallet, ip, paymentMemo);
    
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json({
      success: true,
      submissionId: result.id,
      amountSol: await paymentManager.convertUsdToSol(0.10),
      botWallet: CONFIG.BOT_WALLET_ADDRESS
    });
  } catch (error) {
    res.status(500).json({ error: 'Submission failed' });
  }
});

// Verify payment
router.post('/verify', async (req, res) => {
  try {
    const { paymentMemo } = req.body;
    const result = await giveback.verifyPayment(paymentMemo);
    
    res.json({
      verified: result.success,
      submission: result.submission
    });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

// Get current stats
router.get('/stats', async (req, res) => {
  try {
    const stats = await giveback.getCurrentStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Admin: Select winners
router.post('/admin/select-winners', async (req, res) => {
  try {
    // Admin auth
    const adminKey = req.headers['x-admin-key'];
    if (!adminKey || adminKey !== process.env.ADMIN_API_KEY) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { monthKey } = req.body;
    const result = await giveback.selectWinners(monthKey);

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json({
      success: true,
      winners: result.winners
    });
  } catch (error) {
    res.status(500).json({ error: 'Winner selection failed' });
  }
});

export default router;