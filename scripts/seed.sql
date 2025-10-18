-- Тестовые данные для SkillLink MVP

-- Создание тестовых пользователей
INSERT INTO "User" ("telegramId", "username", "name", "city", "createdAt") VALUES
  ('111111111', 'alice', 'Алиса Иванова', 'Москва', NOW()),
  ('222222222', 'bob', 'Боб Смирнов', 'Санкт-Петербург', NOW()),
  ('333333333', 'charlie', 'Чарли Петров', 'Казань', NOW())
ON CONFLICT ("telegramId") DO NOTHING;

-- Создание тестовых навыков
INSERT INTO "Skill" ("userId", "title", "description", "tags", "mode", "createdAt")
SELECT 
  u.id,
  'Программирование на Python',
  'Могу научить основам Python, Django, FastAPI',
  ARRAY['python', 'backend', 'программирование'],
  'GIVE',
  NOW()
FROM "User" u WHERE u.username = 'alice'
ON CONFLICT DO NOTHING;

INSERT INTO "Skill" ("userId", "title", "description", "tags", "mode", "createdAt")
SELECT 
  u.id,
  'Веб-дизайн в Figma',
  'Научу создавать современные дизайны в Figma',
  ARRAY['дизайн', 'figma', 'ui/ux'],
  'GIVE',
  NOW()
FROM "User" u WHERE u.username = 'bob'
ON CONFLICT DO NOTHING;

INSERT INTO "Skill" ("userId", "title", "description", "tags", "mode", "createdAt")
SELECT 
  u.id,
  'Английский язык',
  'Хочу подтянуть разговорный английский',
  ARRAY['английский', 'языки'],
  'WANT',
  NOW()
FROM "User" u WHERE u.username = 'charlie'
ON CONFLICT DO NOTHING;

INSERT INTO "Skill" ("userId", "title", "description", "tags", "mode", "createdAt")
SELECT 
  u.id,
  'Гитара для начинающих',
  'Могу научить базовым аккордам и простым песням',
  ARRAY['музыка', 'гитара', 'хобби'],
  'GIVE',
  NOW()
FROM "User" u WHERE u.username = 'charlie'
ON CONFLICT DO NOTHING;

-- Вывод результата
SELECT 'Создано пользователей: ' || COUNT(*) FROM "User";
SELECT 'Создано навыков: ' || COUNT(*) FROM "Skill";



