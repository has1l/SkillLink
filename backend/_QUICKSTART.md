# SkillLink MVP v1 — Быстрый старт

## Миграции базы данных

После обновления схемы Prisma необходимо применить миграции:

```bash
cd /root/SkillLink/backend

# Генерация Prisma клиента
npx prisma generate

# Применение миграций (если нужны новые)
# npx prisma migrate dev --name mvp_v1

# Просмотр текущего состояния БД
npx prisma db push
```

## Сборка и запуск

### Разработка

```bash
cd /root/SkillLink/backend

# Установка зависимостей (если нужно)
npm install

# Запуск в режиме разработки
npm run dev
```

### Production

```bash
cd /root/SkillLink/backend

# Сборка TypeScript → JavaScript
npm run build

# Рестарт через PM2
pm2 restart skilllink-api

# Просмотр логов
pm2 logs skilllink-api --lines 50

# Мониторинг
pm2 monit
```

## Проверка API

### Health check

```bash
curl -i https://skilllink.milosecp.beget.tech/health
```

Ожидаемый ответ:
```json
{"ok":true}
```

### Авторизация (требует настоящий initData из Telegram)

```bash
curl -s -X POST https://skilllink.milosecp.beget.tech/api/auth/telegram \
  -H "Content-Type: application/json" \
  -d '{"initData":"YOUR_INIT_DATA_HERE"}' | jq
```

### Профиль пользователя

```bash
curl -s -X POST https://skilllink.milosecp.beget.tech/api/me \
  -H "Content-Type: application/json" \
  -d '{"initData":"YOUR_INIT_DATA_HERE"}' | jq
```

### Поиск навыков (публичный)

```bash
curl -s https://skilllink.milosecp.beget.tech/api/search?query=английский | jq
```

### Создание навыка

```bash
curl -s -X POST https://skilllink.milosecp.beget.tech/api/skills \
  -H "Content-Type: application/json" \
  -d '{
    "initData": "YOUR_INIT_DATA_HERE",
    "title": "Английский B2",
    "description": "Разговорная практика",
    "tags": "английский,разговорный,практика",
    "mode": "GIVE"
  }' | jq
```

### Мои навыки

```bash
curl -s "https://skilllink.milosecp.beget.tech/api/skills/my?initData=YOUR_INIT_DATA_HERE" | jq
```

### Создание заявки на сессию

```bash
curl -s -X POST https://skilllink.milosecp.beget.tech/api/sessions/request \
  -H "Content-Type: application/json" \
  -d '{
    "initData": "YOUR_INIT_DATA_HERE",
    "toUserId": 2,
    "skillId": 1,
    "message": "Давай пообщаемся завтра в 18:00"
  }' | jq
```

### Мои заявки (входящие/исходящие)

```bash
curl -s "https://skilllink.milosecp.beget.tech/api/sessions/my?initData=YOUR_INIT_DATA_HERE" | jq
```

### Ответ на заявку (принять/отклонить)

```bash
# Принять
curl -s -X POST https://skilllink.milosecp.beget.tech/api/sessions/respond \
  -H "Content-Type: application/json" \
  -d '{
    "initData": "YOUR_INIT_DATA_HERE",
    "requestId": 1,
    "action": "accept"
  }' | jq

# Отклонить
curl -s -X POST https://skilllink.milosecp.beget.tech/api/sessions/respond \
  -H "Content-Type: application/json" \
  -d '{
    "initData": "YOUR_INIT_DATA_HERE",
    "requestId": 1,
    "action": "decline"
  }' | jq
```

### Создание отзыва

```bash
curl -s -X POST https://skilllink.milosecp.beget.tech/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "initData": "YOUR_INIT_DATA_HERE",
    "sessionRequestId": 1,
    "rating": 5,
    "comment": "Отличная сессия!"
  }' | jq
```

### Отзывы пользователя

```bash
curl -s https://skilllink.milosecp.beget.tech/api/reviews/1 | jq
```

## Переменные окружения

Убедитесь, что в `/root/SkillLink/backend/.env` установлены:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/skilllink"
TELEGRAM_BOT_TOKEN="YOUR_BOT_TOKEN"
PORT=4000
```

## Структура проекта

```
backend/
├── src/
│   ├── app.ts              # Главный файл приложения
│   ├── lib/
│   │   ├── auth.ts         # Утилиты авторизации (verifyInitData)
│   │   ├── prisma.ts       # Prisma клиент
│   │   └── telegram.ts     # Отправка уведомлений в Telegram
│   └── routes/
│       ├── auth.ts         # /api/auth/*
│       ├── users.ts        # /api/me, /api/profile
│       ├── skills.ts       # /api/skills/*
│       ├── search.ts       # /api/search
│       ├── sessions.ts     # /api/sessions/*
│       └── reviews.ts      # /api/reviews/*
├── public/                 # WebApp (SPA)
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── prisma/
│   └── schema.prisma       # Схема БД
├── dist/                   # Скомпилированный JS
└── package.json
```

## Критерии приёмки (AC)

### ✅ Проверка функционала

1. **Профиль**
   - Открыть WebApp из бота → вкладка "Профиль"
   - Видно: username, name, city
   - Можно редактировать name и city
   - Можно добавлять/редактировать/удалять навыки

2. **Поиск**
   - На вкладке "Главная" есть поиск
   - Вводим запрос → видим карточки навыков других пользователей
   - У каждой карточки: название, владелец, описание, теги, кнопка "Оставить заявку"

3. **Заявки**
   - Нажимаем "Оставить заявку" → получатель получает уведомление в Telegram
   - У отправителя в "Активности" появляется исходящая заявка
   - У получателя в "Активности" появляется входящая заявка с кнопками "Принять/Отклонить"
   - После принятия/отклонения → отправитель получает уведомление
   - Статусы заявок корректно отображаются

4. **Безопасность**
   - Все API запросы с пустым initData возвращают 401
   - Запросы с валидным initData возвращают 200/ok
   - Нельзя редактировать чужие навыки
   - Нельзя отвечать на чужие заявки

5. **База данных**
   - В БД создаются записи: User, Skill, SessionRequest, InteractionEvent
   - User привязывается по telegramId
   - Связи между таблицами работают корректно

## Troubleshooting

### API не отвечает

```bash
pm2 status
pm2 logs skilllink-api --lines 100
```

### Ошибки БД

```bash
# Проверить подключение
psql -U skilllink_user -d skilllink -h localhost

# Пересоздать схему (ОСТОРОЖНО: удалит данные!)
cd /root/SkillLink/backend
npx prisma db push --force-reset
```

### Проблемы с миграциями

```bash
cd /root/SkillLink/backend
npx prisma migrate reset
npx prisma migrate dev
npx prisma generate
```

### Telegram уведомления не приходят

1. Проверить TELEGRAM_BOT_TOKEN в .env
2. Убедиться, что пользователь начал диалог с ботом
3. Проверить логи: `pm2 logs skilllink-api | grep -i telegram`

## Полезные команды

```bash
# Перезапустить всё
cd /root/SkillLink/backend
npm run build && pm2 restart skilllink-api

# Очистить логи PM2
pm2 flush

# Остановить API
pm2 stop skilllink-api

# Удалить процесс из PM2
pm2 delete skilllink-api

# Добавить процесс в PM2
pm2 start dist/app.js --name skilllink-api

# Сохранить конфигурацию PM2
pm2 save

# Автозапуск PM2 при перезагрузке
pm2 startup
```

## Следующие шаги

- [ ] Добавить валидацию входных данных (Zod)
- [ ] Реализовать пагинацию в поиске
- [ ] Добавить фильтры (по городу, по режиму GIVE/WANT)
- [ ] Улучшить UI WebApp (добавить модальные окна вместо prompt)
- [ ] Добавить возможность загрузки аватаров
- [ ] Реализовать систему рейтингов пользователей
- [ ] Добавить real-time уведомления через WebSocket
- [ ] Настроить rate limiting для API
- [ ] Добавить логирование запросов
- [ ] Настроить мониторинг (Sentry, Prometheus)

## Контакты

При возникновении проблем обращайтесь к документации:
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram WebApp](https://core.telegram.org/bots/webapps)
- [Prisma Docs](https://www.prisma.io/docs)
- [Express.js](https://expressjs.com/)

