import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

const r = Router();

r.post('/telegram', async (req, res) => {
  const { telegramId, username, name, avatarUrl } = req.body;
  const user = await prisma.user.upsert({
    where: { telegramId },
    create: { telegramId, username, name, avatarUrl },
    update: { username, name, avatarUrl }
  });
  res.json(user);
});

export default r;



