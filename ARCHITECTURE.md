# 🏗️ Архитектура SkillLink

## Общая структура

```
SkillLink/
├── backend/        # Express + TypeScript + Prisma
├── frontend/       # Vite + React (Telegram WebApp)
├── bot/           # aiogram (Python Telegram Bot)
└── scripts/       # Вспомогательные скрипты
```

## Backend (Express + TypeScript + Prisma)

### Технологии
- **Node.js** + **Express** — веб-сервер
- **TypeScript** — типизация
- **Prisma** — ORM для работы с PostgreSQL
- **Zod** — валидация данных
- **dotenv** — переменные окружения

### Структура
```
backend/
├── src/
│   ├── app.ts              # Главный файл приложения
│   ├── lib/
│   │   └── prisma.ts       # Prisma Client
│   └── routes/
│       ├── auth.ts         # Авторизация через Telegram
│       ├── users.ts        # Работа с пользователями
│       ├── skills.ts       # CRUD навыков
│       ├── sessions.ts     # Управление сессиями
│       └── reviews.ts      # Отзывы
└── prisma/
    └── schema.prisma       # Схема базы данных
```

### API Эндпоинты

#### Auth
- `POST /auth/telegram` — авторизация через Telegram WebApp

#### Users
- `GET /users/me/:telegramId` — получить профиль

#### Skills
- `GET /skills` — список навыков (с фильтрами)
- `POST /skills` — создать навык
- `GET /skills/:id` — детали навыка
- `PUT /skills/:id` — обновить навык
- `DELETE /skills/:id` — удалить навык

#### Session Requests
- `POST /session_requests` — создать запрос
- `GET /session_requests/mine/:userId` — мои сессии
- `POST /session_requests/:id/accept` — принять
- `POST /session_requests/:id/reject` — отклонить
- `POST /session_requests/:id/confirm` — подтвердить завершение

#### Reviews
- `POST /reviews` — оставить отзыв
- `GET /reviews/user/:userId` — отзывы пользователя

### База данных

#### Модели

**User** — пользователи из Telegram
- id, telegramId, username, name, avatarUrl, city

**Skill** — навыки (что могу/хочу)
- id, userId, title, description, tags[], mode (GIVE/WANT)

**SessionRequest** — запросы на сессии
- id, fromUserId, toUserId, status, agreedAt

**InteractionEvent** — события взаимодействия
- id, sessionRequestId, userId, type, payload

**Review** — отзывы после сессий
- id, sessionRequestId, authorId, rating, comment

#### Связи
- User → Skills (1:N)
- User → SessionRequests (1:N from/to)
- SessionRequest → InteractionEvents (1:N)
- SessionRequest → Review (1:1)

## Frontend (Vite + React)

### Технологии
- **Vite** — сборщик
- **React 18** — UI библиотека
- **React Router** — роутинг
- **Axios** — HTTP клиент

### Структура
```
frontend/
├── src/
│   ├── main.jsx           # Точка входа
│   ├── App.jsx            # Главный компонент + роутинг
│   ├── api/
│   │   └── axios.js       # Настройка Axios
│   ├── components/
│   │   ├── TabBar.jsx     # Нижняя навигация
│   │   ├── SkillCard.jsx  # Карточка навыка
│   │   └── SessionCard.jsx # Карточка сессии
│   └── pages/
│       ├── Home.jsx       # Главная (фид навыков)
│       ├── Sessions.jsx   # Сессии
│       └── Profile.jsx    # Профиль
└── index.html
```

### Страницы

#### 🏠 Home (/)
- Фид всех навыков
- Поиск и фильтры
- Карточки с кнопкой "Связаться"

#### 📆 Sessions (/sessions)
- Список активных сессий
- Статусы: PENDING, AGREED, COMPLETED
- Кнопки принятия/подтверждения

#### 👤 Profile (/profile)
- Информация о пользователе
- Мои навыки (могу/хочу)
- Добавление навыков

### Компоненты

**TabBar** — нижняя навигация (фиксированная)

**SkillCard** — карточка навыка:
- Заголовок
- Описание
- Теги
- Режим (могу/хочу)
- Кнопка "Связаться"

**SessionCard** — карточка сессии:
- Участники
- Статус
- Действия (принять/подтвердить)

## Bot (aiogram Python)

### Технологии
- **Python 3.10+**
- **aiogram 3.6** — Telegram Bot Framework

### Функционал
- `/start` — приветствие + кнопка WebApp
- Callback: "Как работает"
- Ссылка на поддержку

### Структура
```
bot/
├── main.py            # Главный файл бота
├── requirements.txt   # Зависимости
└── .env              # Токен + URL WebApp
```

## Потоки данных

### 1. Регистрация пользователя
```
Telegram → WebApp → POST /auth/telegram → User в БД
```

### 2. Создание навыка
```
WebApp (Profile) → POST /skills → Skill в БД
```

### 3. Поиск навыков
```
WebApp (Home) → GET /skills → Список Skills
```

### 4. Создание сессии
```
WebApp → POST /session_requests → SessionRequest (PENDING)
```

### 5. Принятие сессии
```
WebApp → POST /session_requests/:id/accept → Status: AGREED
```

### 6. Подтверждение завершения
```
WebApp → POST /session_requests/:id/confirm → Status: COMPLETED
```

### 7. Отзыв
```
WebApp → POST /reviews → Review в БД
```

## Безопасность (TODO)

- [ ] Валидация Telegram WebApp InitData
- [ ] JWT токены для API
- [ ] Rate limiting
- [ ] CORS настройки для продакшена
- [ ] Sanitization пользовательского ввода
- [ ] HTTPS для продакшена

## Масштабирование (Future)

- [ ] Кэширование (Redis)
- [ ] Пагинация для списков
- [ ] Индексы в БД для поиска
- [ ] WebSocket для real-time уведомлений
- [ ] CDN для статики
- [ ] Load Balancer
- [ ] Мониторинг (Sentry, Prometheus)

## Деплой

### Backend
- Render / Railway / Fly.io
- PostgreSQL: Supabase / Neon / Beget

### Frontend
- Vercel / Netlify / Cloudflare Pages

### Bot
- VPS / Railway / Heroku

## Переменные окружения

### Backend
```env
DATABASE_URL=postgresql://...
PORT=4000
NODE_ENV=production
```

### Frontend
```env
VITE_API_URL=https://api.skilllink.com
```

### Bot
```env
TELEGRAM_BOT_TOKEN=...
WEBAPP_URL=https://app.skilllink.com
```



