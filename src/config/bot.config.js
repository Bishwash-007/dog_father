import TelegramBot from 'node-telegram-bot-api';
import { BOT_FATHER_SECRET, SERVER_URL } from './env.config.js';

export const bot = new TelegramBot(BOT_FATHER_SECRET, { webHook: true });
const WEB_HOOK_URL = `${SERVER_URL}/webhook`;

export const initWebHook = async () => {
  const webhookInfo = await bot.getWebHookInfo();
  if (webhookInfo.url !== WEB_HOOK_URL) {
    await bot.setWebHook(WEB_HOOK_URL, {
      max_connections: 100,
    });
  }
};
