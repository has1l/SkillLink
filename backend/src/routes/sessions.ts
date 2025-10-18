import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authFromInitData } from '../lib/auth.js';
import { sendTelegramNotification } from '../lib/telegram.js';

const r = Router();

/**
 * POST /api/sessions/request
 * Создать заявку на сессию
 */
r.post('/request', async (req, res) => {
  try {
    const { initData, toUserId, skillId, message } = req.body;
    const fromUser = await authFromInitData(initData);

    if (!toUserId) {
      return res.status(400).json({ ok: false, error: 'toUserId required' });
    }

    // Проверяем, что получатель существует
    const toUser = await prisma.user.findUnique({
      where: { id: Number(toUserId) }
    });

    if (!toUser) {
      return res.status(404).json({ ok: false, error: 'recipient not found' });
    }

    // Создаем заявку
    const sessionRequest = await prisma.sessionRequest.create({
      data: {
        fromUserId: fromUser.id,
        toUserId: Number(toUserId),
        status: 'PENDING',
        events: {
          create: {
            userId: fromUser.id,
            type: 'PROPOSAL',
            payload: {
              text: message || 'Хочу обменяться навыками',
              skillId: skillId || null
            }
          }
        }
      },
      include: {
        from: true,
        to: true,
        events: true
      }
    });

    // Отправляем уведомление получателю
    const notificationText = `💬 <b>Новая заявка на сессию</b>\n\nОт: @${fromUser.username || fromUser.name || 'пользователя'}\n${message ? `Сообщение: ${message}` : ''}\n\nОткройте приложение: https://skilllink.milosecp.beget.tech`;
    
    await sendTelegramNotification(toUser, notificationText);

    return res.json({ ok: true, request: sessionRequest });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(400).json({ ok: false, error: message });
  }
});

/**
 * POST /api/sessions/respond
 * Принять или отклонить заявку
 */
r.post('/respond', async (req, res) => {
  try {
    const { initData, requestId, action } = req.body;
    const user = await authFromInitData(initData);

    if (!requestId || !action) {
      return res.status(400).json({ ok: false, error: 'requestId and action required' });
    }

    if (action !== 'accept' && action !== 'decline') {
      return res.status(400).json({ ok: false, error: 'action must be accept or decline' });
    }

    // Проверяем, что заявка существует и адресована текущему пользователю
    const request = await prisma.sessionRequest.findUnique({
      where: { id: Number(requestId) },
      include: { from: true, to: true }
    });

    if (!request) {
      return res.status(404).json({ ok: false, error: 'request not found' });
    }

    if (request.toUserId !== user.id) {
      return res.status(403).json({ ok: false, error: 'forbidden: not your request' });
    }

    // Обновляем статус
    const newStatus = action === 'accept' ? 'AGREED' : 'REJECTED';
    const eventType = action === 'accept' ? 'ACCEPT' : 'REJECT';

    const updatedRequest = await prisma.sessionRequest.update({
      where: { id: Number(requestId) },
      data: {
        status: newStatus,
        agreedAt: action === 'accept' ? new Date() : null,
        events: {
          create: {
            userId: user.id,
            type: eventType,
            payload: {}
          }
        }
      },
      include: {
        from: true,
        to: true,
        events: true
      }
    });

    // Отправляем уведомление автору заявки
    const notificationText = action === 'accept'
      ? `✅ <b>Заявка принята!</b>\n\n@${user.username || user.name || 'Пользователь'} принял(а) вашу заявку на сессию.\n\nОткройте приложение: https://skilllink.milosecp.beget.tech`
      : `❌ <b>Заявка отклонена</b>\n\n@${user.username || user.name || 'Пользователь'} отклонил(а) вашу заявку.\n\nОткройте приложение: https://skilllink.milosecp.beget.tech`;

    await sendTelegramNotification(request.from, notificationText);

    return res.json({ ok: true, request: updatedRequest });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(400).json({ ok: false, error: message });
  }
});

/**
 * GET /api/sessions/my
 * Получить заявки текущего пользователя (входящие и исходящие)
 */
r.get('/my', async (req, res) => {
  try {
    const initData = req.query.initData as string;
    const user = await authFromInitData(initData);

    // Входящие заявки (адресованные мне)
    const incoming = await prisma.sessionRequest.findMany({
      where: { toUserId: user.id },
      include: {
        from: {
          select: {
            id: true,
            username: true,
            name: true,
            avatarUrl: true,
            city: true
          }
        },
        events: true
      },
      orderBy: { createdAt: 'desc' }
    });

    // Исходящие заявки (отправленные мной)
    const outgoing = await prisma.sessionRequest.findMany({
      where: { fromUserId: user.id },
      include: {
        to: {
          select: {
            id: true,
            username: true,
            name: true,
            avatarUrl: true,
            city: true
          }
        },
        events: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      ok: true,
      incoming,
      outgoing
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(401).json({ ok: false, error: message });
  }
});

export default r;



