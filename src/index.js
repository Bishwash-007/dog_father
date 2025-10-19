import app from './app.js';
import { PORT } from './config/env.config.js';
import bot from './config/bot.config.js';
import { queryGemini } from './services/bot.services.js';

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${3000}`);
});

bot.on('message', async msg => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (!text || text.startsWith('/')) {
    return;
  }

  try {
    bot.sendChatAction(chatId, 'typing');
    const replyText = await queryGemini(text);
    bot.sendMessage(chatId, replyText, { parse_mode: 'Markdown' });
  } catch (error) {
    console.error('Error handling message:', error);
    bot.sendMessage(
      chatId,
      'Sorry, I hit an error while processing that request. Please try again later.'
    );
  }
});
