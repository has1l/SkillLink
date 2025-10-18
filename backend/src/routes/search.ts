import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

const r = Router();

/**
 * GET /api/search?query=...&city=...&mode=...&limit=...&offset=...
 * Поиск навыков по запросу
 */
r.get('/', async (req, res) => {
  try {
    const query = (req.query.query as string) || '';
    const city = req.query.city as string;
    const mode = req.query.mode as string;
    const limit = Number(req.query.limit) || 20;
    const offset = Number(req.query.offset) || 0;

    // Формируем условия поиска
    const whereConditions: any = {};

    // Поиск по запросу в title, description или tags
    if (query) {
      whereConditions.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { tags: { hasSome: [query] } }
      ];
    }

    // Фильтр по режиму навыка (GIVE/WANT)
    if (mode && (mode === 'GIVE' || mode === 'WANT')) {
      whereConditions.mode = mode;
    }

    // Фильтр по городу пользователя
    if (city) {
      whereConditions.user = {
        city: { contains: city, mode: 'insensitive' }
      };
    }

    // Выполняем поиск
    const skills = await prisma.skill.findMany({
      where: whereConditions,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            name: true,
            city: true,
            avatarUrl: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset
    });

    // Подсчитываем общее количество для пагинации
    const total = await prisma.skill.count({ where: whereConditions });

    return res.json({
      ok: true,
      skills,
      total,
      limit,
      offset
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(500).json({ ok: false, error: message });
  }
});

export default r;

