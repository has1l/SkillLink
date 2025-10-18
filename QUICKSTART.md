# ⚡ Быстрый старт SkillLink (5 минут)

## 📋 Предварительные требования

- Node.js 18+ и npm
- PostgreSQL (или доступ к БД)
- Python 3.10+ (для бота, опционально)
- Git

## 🚀 Установка за 5 шагов

### 1️⃣ Клонируй и установи зависимости (2 мин)

```bash
# Клонируй репозиторий
cd /Users/rodion/Desktop/SkillLink

# Установи зависимости backend
cd backend
npm install

# Установи зависимости frontend
cd ../frontend
npm install

cd ..
```

### 2️⃣ Настрой базу данных (1 мин)

```bash
cd backend

# Создай .env файл
cat > .env << EOF
DATABASE_URL=postgresql://milosecp_skill:skill123!@milosecp.beget.tech:5432/milosecp_skill
PORT=4000
EOF

# Сгенерируй Prisma клиент
npm run prisma:gen

# Выполни миграции (создай таблицы)
npm run prisma:mig

cd ..
```

### 3️⃣ Настрой frontend (30 сек)

```bash
cd frontend

# Создай .env файл
cat > .env << EOF
VITE_API_URL=http://localhost:4000
EOF

cd ..
```

### 4️⃣ Запусти проект (30 сек)

Открой **два терминала**:

**Терминал 1 — Backend:**
```bash
cd backend
npm run dev
```

**Терминал 2 — Frontend:**
```bash
cd frontend
npm run dev
```

### 5️⃣ Проверь работу (1 мин)

1. Открой браузер: http://localhost:3000
2. Увидишь приложение с тремя вкладками
3. Проверь API: http://localhost:4000/health

## ✅ Готово!

Теперь можешь:
- Просматривать навыки на главной странице
- Создавать запросы на сессии
- Управлять своим профилем

## 📝 Добавить тестовые данные

```bash
# В терминале backend
cd backend
npm run prisma:gen

# Подключись к БД и выполни:
psql $DATABASE_URL < ../scripts/seed.sql
```

Или через API:
```bash
chmod +x scripts/test-api.sh
./scripts/test-api.sh
```

## 🤖 Запустить бота (опционально)

```bash
cd bot

# Создай виртуальное окружение
python3 -m venv venv
source venv/bin/activate

# Установи зависимости
pip install -r requirements.txt

# Создай .env
cat > .env << EOF
TELEGRAM_BOT_TOKEN=your_bot_token_here
WEBAPP_URL=http://localhost:3000
EOF

# Запусти
python main.py
```

## 🐛 Проблемы?

### Backend не запускается
- Проверь правильность DATABASE_URL в backend/.env
- Убедись, что PostgreSQL доступен
- Проверь порт 4000 (должен быть свободен)

### Frontend не видит Backend
- Убедись, что Backend запущен
- Проверь VITE_API_URL в frontend/.env
- Проверь порт 3000 (должен быть свободен)

### Ошибка при миграции
```bash
cd backend
npm run prisma:gen
npm run prisma:mig
```

## 📚 Дополнительная документация

- [README.md](README.md) — общая информация
- [SETUP.md](SETUP.md) — подробная установка
- [ARCHITECTURE.md](ARCHITECTURE.md) — архитектура проекта
- [CONTRIBUTING.md](CONTRIBUTING.md) — участие в разработке

## 🎯 Следующие шаги

1. Изучи API эндпоинты в ARCHITECTURE.md
2. Добавь свои навыки через интерфейс
3. Протестируй создание сессий
4. Настрой Telegram бота с реальным токеном

Удачи! 🚀



