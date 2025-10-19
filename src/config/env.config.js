import { config } from 'dotenv';

config({ path: '.env' });

export const { BOT_FATHER_SECRET, GEMINI_API_KEY, PORT, SERVER_URL } =
  process.env;
