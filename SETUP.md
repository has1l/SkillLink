# 🚀 Инструкция по запуску SkillLink MVP

## Шаг 1: Установка зависимостей

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Bot (опционально)
```bash
cd bot
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Шаг 2: Настройка окружения

### Backend
```bash
cd backend
cp .env.example .env
```

Отредактируй `backend/.env` и установи реальный `DATABASE_URL`:
```env
DATABASE_URL=postgresql://milosecp_skill:skill123!@milosecp.beget.tech:5432/milosecp_skill
PORT=4000
```

### Frontend
```bash
cd frontend
cp .env.example .env
```

Отредактируй `frontend/.env`:
```env
VITE_API_URL=http://localhost:4000
```

### Bot (если нужен)
```bash
cd bot
cp .env.example .env
```

Отредактируй `bot/.env`:
```env
TELEGRAM_BOT_TOKEN=your_bot_token_from_botfather
WEBAPP_URL=http://localhost:3000
```

## Шаг 3: Инициализация базы данных

```bash
cd backend

# Генерация Prisma Client
npm run prisma:gen

# Выполнение миграций (создание таблиц)
npm run prisma:mig
```

При выполнении миграций Prisma создаст все необходимые таблицы в базе данных.

## Шаг 4: Запуск

### Терминал 1 — Backend
```bash
cd backend
npm run dev
```

Сервер запустится на `http://localhost:4000`
Проверка: открой `http://localhost:4000/health` — должен вернуть `{"ok":true}`

### Терминал 2 — Frontend
```bash
cd frontend
npm run dev
```

Веб-приложение запустится на `http://localhost:3000`

### Терминал 3 — Bot (опционально)
```bash
cd bot
source venv/bin/activate  # Windows: venv\Scripts\activate
python main.py
```

## 🎯 Проверка работы

1. Открой `http://localhost:3000`
2. Ты увидишь три вкладки: 🏠 Главная, 📆 Сессии, 👤 Профиль
3. На главной странице будет список навыков (если есть в БД)
4. Можешь создать навык через API или напрямую в БД

## 📝 Создание тестовых данных

### Создать пользователя и навык через API:

```bash
# Создать пользователя
curl -X POST http://localhost:4000/auth/telegram \
  -H "Content-Type: application/json" \
  -d '{
    "telegramId": "123456789",
    "username": "testuser",
    "name": "Test User"
  }'

# Создать навык (используй userId из ответа выше)
curl -X POST http://localhost:4000/skills \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "title": "Программирование на Python",
    "description": "Могу научить основам Python",
    "tags": ["python", "программирование"],
    "mode": "GIVE"
  }'
```

## 🐛 Возможные проблемы

### Ошибка подключения к БД
- Проверь правильность `DATABASE_URL` в `backend/.env`
- Убедись, что PostgreSQL запущен и доступен

### Ошибка при миграции
- Проверь права доступа к базе данных
- Возможно, нужно сначала создать базу данных вручную

### Frontend не видит Backend
- Проверь, что Backend запущен на порту 4000
- Проверь `VITE_API_URL` в `frontend/.env`
- Проверь CORS настройки в backend

## 🎉 Готово!

Теперь у тебя запущен полный MVP SkillLink:
- ✅ Backend API работает
- ✅ Frontend доступен в браузере
- ✅ База данных настроена
- ✅ (опционально) Telegram бот запущен

Можешь начинать разработку и тестирование функционала!



