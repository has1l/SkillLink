# SkillLink — Платформа обмена навыками и временем

P2P-платформа для обмена навыками через Telegram WebApp.

## 🏗️ Архитектура

Проект состоит из трёх частей:

- **backend/** — Express + TypeScript + Prisma + PostgreSQL
- **frontend/** — Vite + React (Telegram WebApp)
- **bot/** — aiogram (Python, Telegram бот)

## 🚀 Быстрый старт

### 1. Backend

```bash
cd backend
npm install

# Настроить .env
cp .env.example .env
# Отредактировать .env и указать реальный DATABASE_URL

# Сгенерировать Prisma клиент и выполнить миграции
npm run prisma:gen
npm run prisma:mig

# Запустить dev сервер
npm run dev
```

Backend запустится на `http://localhost:4000`

Проверка: `curl http://localhost:4000/health`

### 2. Frontend

```bash
cd frontend
npm install

# Настроить .env
cp .env.example .env
# Отредактировать .env и указать VITE_API_URL

# Запустить dev сервер
npm run dev
```

Frontend запустится на `http://localhost:3000`

### 3. Bot (опционально)

```bash
cd bot

# Создать виртуальное окружение
python3 -m venv venv
source venv/bin/activate  # на Windows: venv\Scripts\activate

# Установить зависимости
pip install -r requirements.txt

# Настроить .env
cp .env.example .env
# Отредактировать .env и указать TELEGRAM_BOT_TOKEN и WEBAPP_URL

# Запустить бота
python main.py
```

## 📊 База данных

Проект использует PostgreSQL через Prisma ORM.

**Модели:**
- `User` — пользователи (из Telegram)
- `Skill` — навыки (могу/хочу)
- `SessionRequest` — запросы на сессию
- `InteractionEvent` — события взаимодействия
- `Review` — отзывы после сессий

## 🔑 Переменные окружения

### Backend (.env)

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DBNAME
PORT=4000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:4000
```

### Bot (.env)

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
WEBAPP_URL=https://your-webapp-url
```

## 📱 API эндпоинты

### Auth
- `POST /auth/telegram` — авторизация через Telegram

### Users
- `GET /users/me/:telegramId` — получить профиль пользователя

### Skills
- `GET /skills` — список всех навыков
- `POST /skills` — создать навык

### Session Requests
- `POST /session_requests` — создать запрос на сессию
- `GET /session_requests/mine/:userId` — мои сессии
- `POST /session_requests/:id/accept` — принять сессию
- `POST /session_requests/:id/confirm` — подтвердить завершение

### Reviews
- `POST /reviews` — оставить отзыв

## 🎯 Функционал MVP

### Главная (/)
- Фид навыков
- Поиск по навыкам
- Фильтры (могу/хочу)
- Кнопка "Связаться"

### Сессии (/sessions)
- Список активных сессий
- Статусы: PENDING, AGREED, COMPLETED
- Кнопки принятия/подтверждения

### Профиль (/profile)
- Информация о пользователе
- Мои навыки
- Добавление новых навыков

## 🛠️ Технологии

**Backend:**
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod (валидация)

**Frontend:**
- Vite
- React 18
- React Router
- Axios

**Bot:**
- Python 3
- aiogram 3.6

## 📝 TODO для продакшена

- [ ] Настроить CORS правильно
- [ ] Добавить JWT авторизацию
- [ ] Валидация Telegram WebApp данных
- [ ] Загрузка аватаров
- [ ] Уведомления в Telegram
- [ ] Деплой на сервер
- [ ] Настроить HTTPS
- [ ] Добавить rate limiting

## 👨‍💻 Разработка

Команды для разработки:

```bash
# Backend
cd backend
npm run dev          # запустить dev сервер
npm run build        # собрать продакшн
npm run prisma:gen   # сгенерировать Prisma клиент
npm run prisma:mig   # выполнить миграции

# Frontend
cd frontend
npm run dev          # запустить dev сервер
npm run build        # собрать продакшн
npm run preview      # preview продакшн сборки

# Bot
cd bot
python main.py       # запустить бота
```

## 📄 Лицензия

MIT



