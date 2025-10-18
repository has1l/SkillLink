import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authFromInitData } from '../lib/auth.js';

const r = Router();

/**
 * GET /api/skills/my
 * Получить навыки текущего пользователя
 */
r.get('/my', async (req, res) => {
  try {
    const initData = req.query.initData as string;
    const user = await authFromInitData(initData);

    const skills = await prisma.skill.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ ok: true, skills });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(401).json({ ok: false, error: message });
  }
});

/**
 * POST /api/skills
 * Создать новый навык
 */
r.post('/', async (req, res) => {
  try {
    const { initData, title, description, tags, mode } = req.body;
    const user = await authFromInitData(initData);

    if (!title) {
      return res.status(400).json({ ok: false, error: 'title required' });
    }

    // Преобразуем tags: если строка (CSV) - разделяем, если массив - используем как есть
    let tagsArray: string[] = [];
    if (typeof tags === 'string') {
      tagsArray = tags.split(',').map((t: string) => t.trim()).filter(Boolean);
    } else if (Array.isArray(tags)) {
      tagsArray = tags;
    }

    const skill = await prisma.skill.create({
      data: {
        userId: user.id,
        title,
        description: description || null,
        tags: tagsArray,
        mode: mode || 'GIVE'
      }
    });

    return res.json({ ok: true, skill });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(400).json({ ok: false, error: message });
  }
});

/**
 * PUT /api/skills/:id
 * Обновить свой навык
 */
r.put('/:id', async (req, res) => {
  try {
    const { initData, title, description, tags, mode } = req.body;
    const user = await authFromInitData(initData);
    const skillId = Number(req.params.id);

    // Проверяем, что навык принадлежит пользователю
    const existingSkill = await prisma.skill.findUnique({
      where: { id: skillId }
    });

    if (!existingSkill) {
      return res.status(404).json({ ok: false, error: 'skill not found' });
    }

    if (existingSkill.userId !== user.id) {
      return res.status(403).json({ ok: false, error: 'forbidden: not your skill' });
    }

    // Преобразуем tags
    let tagsArray: string[] | undefined = undefined;
    if (typeof tags === 'string') {
      tagsArray = tags.split(',').map((t: string) => t.trim()).filter(Boolean);
    } else if (Array.isArray(tags)) {
      tagsArray = tags;
    }

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (tagsArray !== undefined) updateData.tags = tagsArray;
    if (mode !== undefined) updateData.mode = mode;

    const skill = await prisma.skill.update({
      where: { id: skillId },
      data: updateData
    });

    return res.json({ ok: true, skill });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(400).json({ ok: false, error: message });
  }
});

/**
 * DELETE /api/skills/:id
 * Удалить свой навык
 */
r.delete('/:id', async (req, res) => {
  try {
    const { initData } = req.body;
    const user = await authFromInitData(initData);
    const skillId = Number(req.params.id);

    // Проверяем, что навык принадлежит пользователю
    const existingSkill = await prisma.skill.findUnique({
      where: { id: skillId }
    });

    if (!existingSkill) {
      return res.status(404).json({ ok: false, error: 'skill not found' });
    }

    if (existingSkill.userId !== user.id) {
      return res.status(403).json({ ok: false, error: 'forbidden: not your skill' });
    }

    await prisma.skill.delete({
      where: { id: skillId }
    });

    return res.json({ ok: true, message: 'skill deleted' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'server error';
    return res.status(400).json({ ok: false, error: message });
  }
});

export default r;



