import express from 'express';
import { handleMessage } from './services/bot.services.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (_, res) =>
  res.send({
    message: 'server is running lol',
  })
);

app.post('/webhook', handleMessage);

export default app;
