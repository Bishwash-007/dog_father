import TelegramBot from 'node-telegram-bot-api';
import { BOT_FATHER_SECRET } from './env.config.js';

const bot = new TelegramBot(BOT_FATHER_SECRET, { polling: true });

export default bot;
