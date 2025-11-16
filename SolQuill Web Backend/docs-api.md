# SolQuill API Documentation

## Base URL
- Production: `https://solquill-api.vercel.app`
- Development: `http://localhost:3001`

## Authentication
All requests from web app are rate-limited by IP. Telegram users get auth tokens.

## Endpoints

### 1. Create Poem Request
**POST** `/api/poem/create`

**Body:**
```json
{
  "wallet": "7xq9...abc",
  "style": "tech-mystic",
  "addons": ["archetype", "horoscope"]
}