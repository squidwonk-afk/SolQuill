import dotenv from 'dotenv';
dotenv.config();

export const CONFIG = {
  PORT: process.env.PORT || 3001,
  CORS_ORIGIN: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
  
  // Solana
  SOLANA_RPC_URL: process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
  BOT_WALLET_ADDRESS: process.env.BOT_WALLET_ADDRESS!,
  
  // APIs
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY!,
  SOLSCAN_API_KEY: process.env.SOLSCAN_API_KEY || '',
  
  // ICP
  ICP_CANISTER_ID: process.env.ICP_CANISTER_ID!,
  ICP_HOST: process.env.ICP_HOST || 'https://icp0.io',
  
  // Pricing (USD)
  BASE_PRICE: 0.50,
  ADDON_PRICE: 0.25,
  DUEL_PRICE: 0.25,
  
  // Security
  RATE_LIMIT_WINDOW_MS: 60000,
  RATE_LIMIT_MAX_REQUESTS: 30,
  
  // Telegram integration
  TELEGRAM_WEBHOOK_SECRET: process.env.TELEGRAM_WEBHOOK_SECRET || 'solquill_shared_secret'
} as const;