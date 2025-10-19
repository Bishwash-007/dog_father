import { bot } from '../config/bot.config.js';
import { queryGemini } from './gemini.services.js';

export const handleMessage = async (req, res) => {
  try {
    const chat_id = req.body.message.chat.id;
    const message = req.body.message.text;

    const replyText = await queryGemini(message);
    console.log('User :', message);
    console.log('Dog Father : ', replyText);

    await bot.sendChatAction(chat_id, 'typing');
    await bot.sendMessage(chat_id, replyText, { parse_mode: 'Markdown' });

    return res.status(200).json({
      message: 'message sent successfully',
      replyText,
    });
  } catch (error) {
    throw new Error({
      message: error.message,
    });
  }
};

// just for the local development or while making use of pooling

// bot.on('message', async msg => {
//   const chatId = msg.chat.id;
//   const text = msg.text;

//   if (!text || text.startsWith('/')) {
//     return;
//   }

//   try {
//     bot.sendChatAction(chatId, 'typing');
//     const replyText = await queryGemini(text);
//     bot.sendMessage(chatId, replyText, { parse_mode: 'Markdown' });
//   } catch (error) {
//     console.error('Error handling message:', error);
//     bot.sendMessage(
//       chatId,
//       'Sorry, I hit an error while processing that request. Please try again later.'
//     );
//   }
// });
