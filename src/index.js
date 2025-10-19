import app from './app.js';
import { PORT } from './config/env.config.js';
import { initWebHook } from './config/bot.config.js';

app.listen(PORT, async () => {
  console.log(`server running on http://localhost:${3000}`);
  await initWebHook();
});
