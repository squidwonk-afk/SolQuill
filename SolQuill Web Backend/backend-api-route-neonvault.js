import express from 'express';
import { GivebackManager } from '../services/giveback';
import { SecurityManager } from '../middleware/security';
import { CONFIG } from '../config';

const router = express.Router();
const giveback = new GivebackManager();

// Submit wallet for giveback
router.post('/submit', async (req, res) => {
  try {
    const { wallet, paymentMemo } = req.body;
    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    
    // Check rate limit
    if (!await SecurityManager.checkRateLimit(ip)) {
      return res.status(429).json({ error: 'Rate limit exceeded' });
    }

    // Check if already submitted this month
    const status = await giveback.getSubmissionStatus(ip);
    if (!status.canSubmit) {
      return res.status(400).json({ error: status.error || 'Already submitted' });
    }

    // Calculate cost
    const amountSol = await giveback.getGivebackCostInSol();

    // Create submission
    const result = await giveback.submitEntry(wallet, ip, paymentMemo, amountSol);
    
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json({
      success: true,
      submissionId: result.id,
      amountSol,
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

// Admin: Trigger winner selection
router.post('/admin/select-winners', async (req, res) => {
  const { monthKey } = req.body;
  
  // Admin auth
  if (!SecurityManager.isAdmin(req.headers['x-admin-key'])) {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  const result = await giveback.selectWinners(monthKey);
  res.json(result);
});

export default router;