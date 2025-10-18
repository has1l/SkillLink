import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authFromInitData } from '../lib/auth.js';

const r = Router();

/**
 * POST /api/me
 * Получить профиль текущего пользователя
 */
r.post('/me', async (req, res) => {
  try {
    const { initData } = req.body;
    const user = await authFromInitData(initData);

    return res.json({
      ok: true,
      user: {
        id: user.id,
        telegramId: user.telegramId,
        username: user.username,
        name: user.name,
        avatarUrl: user.avatarUrl,
        city: user.city,
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(401).json({ ok: false, error: message });
  }
});

/**
 * PUT /api/profile
 * Обновить профиль текущего пользователя
 */
r.put('/profile', async (req, res) => {
  try {
    const { initData, name, city, avatarUrl } = req.body;
    const user = await authFromInitData(initData);

    // Обновляем только переданные поля
    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (city !== undefined) updateData.city = city;
    if (avatarUrl !== undefined) updateData.avatarUrl = avatarUrl;

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: updateData
    });

    return res.json({
      ok: true,
      user: {
        id: updatedUser.id,
        telegramId: updatedUser.telegramId,
        username: updatedUser.username,
        name: updatedUser.name,
        avatarUrl: updatedUser.avatarUrl,
        city: updatedUser.city,
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(401).json({ ok: false, error: message });
  }
});

export default r;



