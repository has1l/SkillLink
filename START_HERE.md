# 🎉 Добро пожаловать в SkillLink!

```
   _____ _    _ _ _ _      _       _     
  / ____| |  (_) | | |    (_)     | |    
 | (___ | | ___| | | |     _ _ __ | | __ 
  \___ \| |/ / | | | |    | | '_ \| |/ / 
  ____) |   <| | | | |____| | | | |   <  
 |_____/|_|\_\_|_|_|______|_|_| |_|_|\_\ 
                                          
 P2P платформа обмена навыками и временем
```

## 🎯 Что это?

**SkillLink** — это Telegram WebApp, где люди обмениваются навыками напрямую (P2P).

**Пример:** Я научу тебя программированию → ты научишь меня английскому 🔄

---

## ⚡ Быстрый старт (5 минут)

### 1️⃣ Установи зависимости
```bash
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 2️⃣ Настрой базу данных
```bash
cd backend

# Создай .env (уже настроен с Beget)
echo 'DATABASE_URL=postgresql://milosecp_skill:skill123!@milosecp.beget.tech:5432/milosecp_skill
PORT=4000' > .env

# Инициализируй БД
npm run prisma:gen
npm run prisma:mig
```

### 3️⃣ Настрой frontend
```bash
cd ../frontend
echo 'VITE_API_URL=http://localhost:4000' > .env
cd ..
```

### 4️⃣ Запусти
```bash
# Терминал 1
cd backend && npm run dev

# Терминал 2 (новый терминал)
cd frontend && npm run dev
```

### 5️⃣ Открой
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend API: http://localhost:4000/health

---

## 📚 Документация

| Документ | Описание | Время чтения |
|----------|----------|--------------|
| **[QUICKSTART.md](QUICKSTART.md)** | Быстрый старт за 5 минут | 3 мин |
| **[SETUP.md](SETUP.md)** | Подробная установка | 10 мин |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | Архитектура и API | 15 мин |
| **[NEXT_STEPS.md](NEXT_STEPS.md)** | Что делать дальше | 10 мин |
| **[DEPLOYMENT.md](DEPLOYMENT.md)** | Деплой в продакшен | 20 мин |
| **[CONTRIBUTING.md](CONTRIBUTING.md)** | Как участвовать | 5 мин |
| **[PROJECT_INFO.md](PROJECT_INFO.md)** | Полная информация | 10 мин |

---

## 🏗️ Что включено?

### ✅ Backend (Express + TypeScript + Prisma)
- 🔐 Авторизация через Telegram
- 📝 CRUD навыков
- 🤝 Управление сессиями
- ⭐ Система отзывов
- 🗄️ PostgreSQL через Prisma

**Файлы:** 12 файлов | **API:** 13 endpoints

### ✅ Frontend (Vite + React)
- 🏠 Главная (фид навыков)
- 📆 Сессии (управление встречами)
- 👤 Профиль (навыки пользователя)
- 📱 Адаптивный UI для Telegram

**Файлы:** 11 файлов | **Страницы:** 3

### ✅ Telegram Bot (aiogram Python)
- 🤖 Команда /start
- 🔗 Кнопка открытия WebApp
- 📖 Инструкция использования

**Файлы:** 1 файл

### ✅ Инфраструктура
- 🐳 Docker Compose
- 🔄 GitHub Actions CI/CD
- 📊 Тестовые данные
- 🧪 Скрипты тестирования

---

## 📊 Статистика проекта

```
📁 Файлов исходного кода:    18
📄 Файлов документации:       11
📦 Размер проекта:           228 KB (без node_modules)
🎯 API Endpoints:            13
🎨 React компонентов:        6
🗄️ Моделей БД:              5
```

---

## 🎬 Что дальше?

1. **Тестируй** → Запусти проект и добавь тестовые данные
2. **Настрой бота** → Создай бота через @BotFather
3. **Доработай** → См. [NEXT_STEPS.md](NEXT_STEPS.md)
4. **Деплой** → См. [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 🚀 Альтернативные способы запуска

### С Docker (если установлен)
```bash
docker-compose up
```

### С локальной PostgreSQL
```bash
# Отредактируй backend/.env:
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/skilllink_dev

# Затем запусти как обычно
```

---

## 🐛 Проблемы?

### Backend не запускается
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm run prisma:gen
```

### Frontend показывает ошибки
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Ошибка подключения к БД
- Проверь `DATABASE_URL` в `backend/.env`
- Убедись, что PostgreSQL доступен

---

## 💡 Полезные команды

```bash
# Просмотр БД через GUI
cd backend && npx prisma studio

# Тестирование API
./scripts/test-api.sh

# Добавить тестовые данные
psql $DATABASE_URL < scripts/seed.sql

# Логи в реальном времени
# (запусти dev серверы с --verbose)
```

---

## 📱 Структура навигации

```
🏠 Главная         📆 Сессии         👤 Профиль
├─ Фид навыков     ├─ Активные       ├─ Информация
├─ Поиск           ├─ Ожидающие      ├─ Мои навыки
└─ Фильтры         └─ Завершенные    └─ Статистика
```

---

## 🎓 Технологии

| Категория | Технологии |
|-----------|------------|
| **Backend** | Node.js, Express, TypeScript, Prisma |
| **Frontend** | Vite, React 18, React Router, Axios |
| **База данных** | PostgreSQL 15 |
| **Бот** | Python 3, aiogram 3.6 |
| **Инфраструктура** | Docker, GitHub Actions |

---

## 🌟 Фичи MVP

- ✅ Регистрация через Telegram
- ✅ Создание навыков (могу/хочу)
- ✅ Поиск навыков
- ✅ Запросы на сессии
- ✅ Принятие/отклонение запросов
- ✅ Подтверждение завершения
- ✅ Система отзывов
- ✅ Профиль пользователя

---

## 🤝 Нужна помощь?

- 📖 Читай документацию выше
- 🐛 Открывай Issues в GitHub
- 💬 Telegram: @your_support

---

## 🎉 Готово!

Теперь у тебя есть **полноценный MVP** для P2P обмена навыками!

**Начни с [QUICKSTART.md](QUICKSTART.md)** → запусти проект → тестируй → развивай!

Удачи! 🚀

---

<div align="center">

**Made with ❤️ using Express, React & Telegram**

[GitHub](https://github.com/your-username/skilllink) • [Telegram](https://t.me/skilllink_bot) • [Документация](README.md)

</div>

