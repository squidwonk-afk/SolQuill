import express from 'express';
import { LLMEngine } from '../services/llm';
import { AddonsManager } from '../services/addons';
import { SecurityManager } from '../middleware/security';

const router = express.Router();
const llm = new LLMEngine();
const addons = new AddonsManager();

router.post('/create', async (req, res) => {
  try {
    const { wallet, style, addons: selectedAddons } = req.body;
    
    if (!wallet || !style) {
      return res.status(400).json({ error: 'Wallet and style required' });
    }

    // Calculate cost
    const addonCount = selectedAddons?.length || 0;
    const totalUsd = CONFIG.BASE_PRICE + (addonCount * CONFIG.ADDON_PRICE);

    // Generate payment memo
    const memo = SecurityManager.generatePaymentMemo(
      req.ip || 'web_user',
      `session_${Date.now()}`
    );

    res.json({
      success: true,
      payment: {
        amountUsd: totalUsd,
        memo,
        wallet: CONFIG.BOT_WALLET_ADDRESS
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create poem request' });
  }
});

router.post('/generate', async (req, res) => {
  try {
    const { wallet, style, addons: selectedAddons, walletActivity } = req.body;
    
    const poemRequest = {
      walletActivity,
      style,
      addons: selectedAddons || [],
      userWallet: wallet
    };

    const poem = await llm.generatePoem(poemRequest);
    
    // Process add-ons
    const addonResults = [];
    if (selectedAddons?.length) {
      for (const addon of selectedAddons) {
        const result = await addons.processAddon(addon, walletActivity, wallet);
        addonResults.push(result);
      }
    }

    res.json({
      success: true,
      poem,
      addons: addonResults
    });
  } catch (error) {
    res.status(500).json({ error: 'Poem generation failed' });
  }
});

export default router;