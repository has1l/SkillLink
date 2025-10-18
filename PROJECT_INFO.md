# 📊 SkillLink — Информация о проекте

## 🎯 Что это?

**SkillLink** — P2P платформа для обмена навыками и временем через Telegram WebApp.

Идея: люди могут учить друг друга и обмениваться навыками без денежных транзакций. Например:
- Я научу тебя программированию → ты научишь меня английскому
- Я помогу с дизайном → ты научишь меня играть на гитаре

## 📦 Что создано?

### ✅ Backend (Express + TypeScript + Prisma)
- **Технологии**: Node.js, Express, TypeScript, Prisma ORM, PostgreSQL
- **Файлов**: 7 роутов + конфигурация
- **API эндпоинты**: 13 endpoints для работы со всем функционалом
- **База данных**: 5 моделей (User, Skill, SessionRequest, InteractionEvent, Review)

**Основные фичи:**
- ✅ Авторизация через Telegram
- ✅ CRUD навыков (создание, чтение, обновление, удаление)
- ✅ Управление сессиями (создание, принятие, подтверждение)
- ✅ Система отзывов
- ✅ REST API с CORS

### ✅ Frontend (Vite + React)
- **Технологии**: Vite, React 18, React Router, Axios
- **Файлов**: 8 компонентов + конфигурация
- **Страницы**: 3 (Главная, Сессии, Профиль)

**Основные фичи:**
- ✅ Адаптивный UI под Telegram WebApp
- ✅ Фид навыков с возможностью связаться
- ✅ Управление сессиями (принять/подтвердить)
- ✅ Профиль пользователя
- ✅ Нижняя навигация (TabBar)

### ✅ Telegram Bot (aiogram Python)
- **Технологии**: Python 3, aiogram 3.6
- **Файлов**: 1 главный файл бота

**Основные фичи:**
- ✅ Команда /start с приветствием
- ✅ Кнопка открытия WebApp
- ✅ Инструкция "Как работает"
- ✅ Ссылка на поддержку

### 📚 Документация (9 файлов)
- **README.md** — основная информация о проекте
- **QUICKSTART.md** — быстрый старт за 5 минут
- **SETUP.md** — подробная инструкция по установке
- **ARCHITECTURE.md** — описание архитектуры и API
- **DEPLOYMENT.md** — гайд по деплою в продакшен
- **CONTRIBUTING.md** — как участвовать в разработке
- **CHANGELOG.md** — история изменений
- **LICENSE** — MIT лицензия
- **PROJECT_INFO.md** — этот файл

### 🛠️ Инструменты разработки
- **scripts/seed.sql** — тестовые данные для БД
- **scripts/test-api.sh** — скрипт тестирования API
- **.editorconfig** — настройки редактора
- **.prettierrc** — форматирование кода
- **.gitignore** — игнорируемые файлы
- **.github/workflows/ci.yml** — CI/CD pipeline
- **.github/ISSUE_TEMPLATE/** — шаблоны для issues

## 📁 Полная структура проекта

```
SkillLink/
├── 📄 README.md                    # Главная документация
├── 📄 QUICKSTART.md                # Быстрый старт
├── 📄 SETUP.md                     # Подробная установка
├── 📄 ARCHITECTURE.md              # Архитектура
├── 📄 DEPLOYMENT.md                # Деплой
├── 📄 CONTRIBUTING.md              # Участие в разработке
├── 📄 CHANGELOG.md                 # История изменений
├── 📄 PROJECT_INFO.md              # Информация о проекте
├── 📄 LICENSE                      # MIT лицензия
├── 📄 package.json                 # Root package.json
│
├── 🔧 .gitignore                   # Git ignore
├── 🔧 .editorconfig                # Настройки редактора
├── 🔧 .prettierrc                  # Prettier config
├── 🔧 .prettierignore              # Prettier ignore
│
├── 🐙 .github/
│   ├── workflows/
│   │   └── ci.yml                  # CI/CD pipeline
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md           # Шаблон бага
│       └── feature_request.md      # Шаблон фичи
│
├── 🔨 scripts/
│   ├── seed.sql                    # Тестовые данные
│   └── test-api.sh                 # Тестирование API
│
├── 🖥️ backend/
│   ├── package.json                # Зависимости backend
│   ├── tsconfig.json               # TypeScript config
│   ├── .env.example                # Пример .env
│   │
│   ├── prisma/
│   │   └── schema.prisma           # Prisma схема БД
│   │
│   └── src/
│       ├── app.ts                  # Главный файл
│       │
│       ├── lib/
│       │   └── prisma.ts           # Prisma client
│       │
│       └── routes/
│           ├── auth.ts             # Авторизация
│           ├── users.ts            # Пользователи
│           ├── skills.ts           # Навыки
│           ├── sessions.ts         # Сессии
│           └── reviews.ts          # Отзывы
│
├── 🎨 frontend/
│   ├── package.json                # Зависимости frontend
│   ├── vite.config.js              # Vite config
│   ├── index.html                  # HTML entry
│   ├── .env.example                # Пример .env
│   │
│   └── src/
│       ├── main.jsx                # React entry
│       ├── App.jsx                 # Главный компонент
│       │
│       ├── api/
│       │   └── axios.js            # Axios config
│       │
│       ├── components/
│       │   ├── TabBar.jsx          # Нижняя навигация
│       │   ├── SkillCard.jsx       # Карточка навыка
│       │   └── SessionCard.jsx     # Карточка сессии
│       │
│       └── pages/
│           ├── Home.jsx            # 🏠 Главная
│           ├── Sessions.jsx        # 📆 Сессии
│           └── Profile.jsx         # 👤 Профиль
│
└── 🤖 bot/
    ├── main.py                     # Telegram бот
    ├── requirements.txt            # Python зависимости
    └── .env.example                # Пример .env
```

## 📊 Статистика проекта

### Файлы
- **Всего файлов**: ~40
- **TypeScript/JavaScript**: 15 файлов
- **Python**: 1 файл
- **Markdown документация**: 9 файлов
- **Конфигурация**: 10+ файлов

### Строки кода (примерно)
- **Backend**: ~400 строк
- **Frontend**: ~500 строк
- **Bot**: ~40 строк
- **Документация**: ~2000 строк
- **Всего**: ~3000 строк

### API Endpoints
- `POST /auth/telegram` — авторизация
- `GET /users/me/:telegramId` — профиль
- `GET /skills` — список навыков
- `POST /skills` — создать навык
- `POST /session_requests` — создать сессию
- `GET /session_requests/mine/:userId` — мои сессии
- `POST /session_requests/:id/accept` — принять
- `POST /session_requests/:id/confirm` — подтвердить
- `POST /reviews` — оставить отзыв
- И другие...

## 🚀 Как запустить?

### Быстрый старт (5 минут):
```bash
# 1. Установи зависимости
cd backend && npm install
cd ../frontend && npm install

# 2. Настрой .env файлы
cd backend && cp .env.example .env
cd ../frontend && cp .env.example .env

# 3. Инициализируй БД
cd backend
npm run prisma:gen
npm run prisma:mig

# 4. Запусти (два терминала)
# Терминал 1:
cd backend && npm run dev

# Терминал 2:
cd frontend && npm run dev
```

Подробнее: см. **QUICKSTART.md** или **SETUP.md**

## 🎯 Текущий статус

### ✅ Готово (MVP)
- [x] Backend API
- [x] Frontend UI
- [x] Telegram Bot
- [x] База данных (Prisma + PostgreSQL)
- [x] Документация
- [x] Скрипты для разработки

### 🚧 В разработке
- [ ] Валидация Telegram WebApp InitData
- [ ] JWT авторизация
- [ ] Поиск и фильтры навыков
- [ ] Пагинация
- [ ] Загрузка аватаров
- [ ] Push-уведомления

### 📋 Планируется
- [ ] Рейтинговая система
- [ ] Чат между пользователями
- [ ] Геолокация и карта
- [ ] Мобильное приложение
- [ ] Тесты (unit, integration, e2e)

## 🔗 Полезные ссылки

### Документация
- [README.md](README.md) — начни здесь
- [QUICKSTART.md](QUICKSTART.md) — запусти за 5 минут
- [SETUP.md](SETUP.md) — подробная установка
- [ARCHITECTURE.md](ARCHITECTURE.md) — архитектура
- [DEPLOYMENT.md](DEPLOYMENT.md) — деплой

### Технологии
- [Express](https://expressjs.com/) — веб-фреймворк
- [Prisma](https://www.prisma.io/) — ORM
- [React](https://react.dev/) — UI библиотека
- [Vite](https://vitejs.dev/) — сборщик
- [aiogram](https://docs.aiogram.dev/) — Telegram Bot

### База данных
- Текущая БД: PostgreSQL на Beget
- Альтернативы: Supabase, Neon, Railway

## 🤝 Участие в разработке

Хочешь помочь? Прочитай [CONTRIBUTING.md](CONTRIBUTING.md)

## 📧 Контакты

- **Telegram**: @your_support
- **GitHub Issues**: для багов и предложений

## 📜 Лицензия

MIT — см. [LICENSE](LICENSE)

---

**Создано**: 18 января 2025  
**Версия**: 0.1.0 (MVP)  
**Статус**: 🟢 Готов к разработке и тестированию


