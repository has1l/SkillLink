import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authFromInitData } from '../lib/auth.js';

const r = Router();

/**
 * POST /api/reviews
 * Создать отзыв о пользователе после сессии
 */
r.post('/', async (req, res) => {
  try {
    const { initData, sessionRequestId, rating, comment } = req.body;
    const author = await authFromInitData(initData);

    if (!sessionRequestId || !rating) {
      return res.status(400).json({ ok: false, error: 'sessionRequestId and rating required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ ok: false, error: 'rating must be between 1 and 5' });
    }

    // Проверяем, что сессия существует и пользователь был участником
    const session = await prisma.sessionRequest.findUnique({
      where: { id: Number(sessionRequestId) }
    });

    if (!session) {
      return res.status(404).json({ ok: false, error: 'session not found' });
    }

    if (session.fromUserId !== author.id && session.toUserId !== author.id) {
      return res.status(403).json({ ok: false, error: 'forbidden: not your session' });
    }

    // Проверяем, что отзыв еще не был оставлен
    const existingReview = await prisma.review.findUnique({
      where: { sessionRequestId: Number(sessionRequestId) }
    });

    if (existingReview) {
      return res.status(400).json({ ok: false, error: 'review already exists for this session' });
    }

    // Создаем отзыв
    const review = await prisma.review.create({
      data: {
        sessionRequestId: Number(sessionRequestId),
        authorId: author.id,
        rating: Number(rating),
        comment: comment || null
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true,
            avatarUrl: true
          }
        }
      }
    });

    return res.json({ ok: true, review });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(400).json({ ok: false, error: message });
  }
});

/**
 * GET /api/reviews/:userId
 * Получить отзывы о пользователе
 */
r.get('/:userId', async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    // Получаем все сессии, где пользователь был участником
    const sessions = await prisma.sessionRequest.findMany({
      where: {
        OR: [
          { fromUserId: userId },
          { toUserId: userId }
        ],
        status: 'COMPLETED'
      },
      include: {
        review: {
          include: {
            author: {
              select: {
                id: true,
                username: true,
                name: true,
                avatarUrl: true
              }
            }
          }
        }
      }
    });

    // Фильтруем только те отзывы, которые были оставлены о данном пользователе
    const reviews = sessions
      .map(s => s.review)
      .filter(r => r !== null);

    // Подсчитываем средний рейтинг
    const totalRating = reviews.reduce((sum, r) => sum + (r?.rating || 0), 0);
    const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;

    return res.json({
      ok: true,
      reviews,
      stats: {
        total: reviews.length,
        averageRating: Math.round(averageRating * 10) / 10
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(500).json({ ok: false, error: message });
  }
});

export default r;



