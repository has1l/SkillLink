# 🚀 Деплой SkillLink в продакшен

## Варианты деплоя

### Backend

#### Вариант 1: Railway (Рекомендуется)
```bash
# 1. Установи Railway CLI
npm i -g @railway/cli

# 2. Залогинься
railway login

# 3. Инициализируй проект
cd backend
railway init

# 4. Добавь переменные окружения
railway variables set DATABASE_URL="postgresql://..."
railway variables set PORT=4000
railway variables set NODE_ENV=production

# 5. Деплой
railway up
```

#### Вариант 2: Render
1. Создай новый Web Service на [render.com](https://render.com)
2. Подключи GitHub репозиторий
3. Настройки:
   - **Build Command**: `cd backend && npm install && npm run build && npm run prisma:gen`
   - **Start Command**: `cd backend && npm start`
   - **Environment**: Node
4. Добавь переменные окружения:
   - `DATABASE_URL`
   - `PORT`
   - `NODE_ENV=production`

#### Вариант 3: Vercel (с PostgreSQL)
```bash
cd backend
vercel --prod

# Добавь переменные через UI или CLI
vercel env add DATABASE_URL production
vercel env add PORT production
```

### Frontend

#### Вариант 1: Vercel (Рекомендуется)
```bash
cd frontend
vercel --prod

# Или через UI:
# 1. Подключи GitHub
# 2. Выбери frontend директорию
# 3. Добавь VITE_API_URL в Environment Variables
```

#### Вариант 2: Netlify
```bash
cd frontend
npm run build

# Установи Netlify CLI
npm i -g netlify-cli

# Деплой
netlify deploy --prod --dir=dist

# Настрой переменные окружения в UI
```

#### Вариант 3: Cloudflare Pages
```bash
cd frontend
npm run build

# Через Cloudflare Dashboard:
# 1. Создай новый Pages проект
# 2. Подключи GitHub
# 3. Build command: npm run build
# 4. Build output: dist
# 5. Добавь VITE_API_URL
```

### Bot

#### Вариант 1: Railway
```bash
cd bot
railway init
railway variables set TELEGRAM_BOT_TOKEN="..."
railway variables set WEBAPP_URL="https://..."
railway up
```

#### Вариант 2: VPS (Ubuntu)
```bash
# Подключись к серверу
ssh user@your-server.com

# Установи зависимости
sudo apt update
sudo apt install python3 python3-pip python3-venv

# Клонируй проект
git clone https://github.com/your-username/skilllink.git
cd skilllink/bot

# Создай venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Настрой .env
nano .env

# Создай systemd service
sudo nano /etc/systemd/system/skilllink-bot.service
```

Содержимое service файла:
```ini
[Unit]
Description=SkillLink Telegram Bot
After=network.target

[Service]
Type=simple
User=your-user
WorkingDirectory=/home/your-user/skilllink/bot
Environment="PATH=/home/your-user/skilllink/bot/venv/bin"
ExecStart=/home/your-user/skilllink/bot/venv/bin/python main.py
Restart=always

[Install]
WantedBy=multi-user.target
```

Запусти:
```bash
sudo systemctl enable skilllink-bot
sudo systemctl start skilllink-bot
sudo systemctl status skilllink-bot
```

### База данных

#### Вариант 1: Supabase (Бесплатный)
1. Создай проект на [supabase.com](https://supabase.com)
2. Получи connection string
3. Добавь в DATABASE_URL

#### Вариант 2: Neon (Бесплатный)
1. Создай проект на [neon.tech](https://neon.tech)
2. Получи connection string
3. Добавь в DATABASE_URL

#### Вариант 3: Railway PostgreSQL
```bash
railway add postgres
railway variables
# Используй сгенерированный DATABASE_URL
```

#### Вариант 4: Beget (Текущий)
```
DATABASE_URL=postgresql://milosecp_skill:skill123!@milosecp.beget.tech:5432/milosecp_skill
```

## Настройка Telegram Bot

### 1. Создай бота
```
1. Открой @BotFather в Telegram
2. Отправь /newbot
3. Следуй инструкциям
4. Сохрани токен
```

### 2. Настрой WebApp
```
1. Отправь @BotFather команду /mybots
2. Выбери своего бота
3. Bot Settings → Menu Button → Configure menu button
4. Укажи URL твоего frontend
```

### 3. Настрой команды
```
/setcommands
start - Начать работу с ботом
help - Помощь
```

## Миграция базы данных в проде

```bash
# На локальной машине
cd backend

# Создай миграцию
DATABASE_URL="your_production_url" npm run prisma:mig

# Или через Railway/Render
railway run npm run prisma:mig
```

## Переменные окружения для прода

### Backend
```env
DATABASE_URL=postgresql://user:pass@host:5432/db
PORT=4000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Frontend
```env
VITE_API_URL=https://your-backend.railway.app
```

### Bot
```env
TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
WEBAPP_URL=https://your-frontend.vercel.app
```

## Проверка после деплоя

### Backend
```bash
curl https://your-backend.railway.app/health
# Должен вернуть: {"ok":true}

curl https://your-backend.railway.app/skills
# Должен вернуть список навыков
```

### Frontend
Открой в браузере и проверь:
- ✅ Загружается главная страница
- ✅ Работает навигация
- ✅ API запросы успешны

### Bot
1. Найди бота в Telegram
2. Отправь /start
3. Нажми кнопку WebApp
4. Должно открыться твое приложение

## Мониторинг

### Логи Backend (Railway)
```bash
railway logs
```

### Логи Frontend (Vercel)
```bash
vercel logs
```

### Логи Bot (systemd)
```bash
journalctl -u skilllink-bot -f
```

## HTTPS и домены

### Настройка своего домена

#### Для Frontend (Vercel)
1. Domains → Add Domain
2. Добавь DNS записи в своем регистраторе
3. Подожди пропагации (5-30 мин)

#### Для Backend (Railway)
1. Settings → Custom Domain
2. Добавь CNAME запись
3. Railway автоматически настроит SSL

## Безопасность

### Обязательно сделай:
- [ ] Смени все дефолтные пароли БД
- [ ] Настрой CORS только для своих доменов
- [ ] Используй HTTPS везде
- [ ] Не коммить .env файлы
- [ ] Включи rate limiting
- [ ] Валидируй Telegram WebApp InitData

### Рекомендуется:
- [ ] Настрой мониторинг (Sentry)
- [ ] Настрой бэкапы БД
- [ ] Добавь WAF (Cloudflare)
- [ ] Используй secrets manager

## Стоимость

### Бесплатный tier:
- **Railway**: 500 часов/месяц (достаточно для начала)
- **Vercel**: Unlimited для hobby проектов
- **Supabase**: 500MB БД, 2GB transfer
- **Neon**: 3GB storage

### Ожидаемые затраты (после growth):
- Railway: ~$5-10/месяц
- PostgreSQL: ~$7-15/месяц
- Домен: ~$10-15/год
- **Итого**: ~$15-25/месяц для среднего проекта

## Troubleshooting

### Ошибка "Cannot connect to database"
- Проверь DATABASE_URL
- Убедись, что БД доступна извне
- Проверь firewall правила

### Ошибка "Module not found"
```bash
# Пересобери
npm ci
npm run build
```

### Бот не отвечает
```bash
# Проверь логи
railway logs
# или
journalctl -u skilllink-bot -f
```

## Continuous Deployment

### GitHub Actions
Файл уже создан в `.github/workflows/ci.yml`

При пуше в main автоматически:
1. Запустятся тесты
2. Соберется проект
3. Деплоится на Railway/Vercel

## Полезные команды

```bash
# Откат миграции
npx prisma migrate reset

# Просмотр БД
npx prisma studio

# Проверка статуса
railway status
vercel status
```

Удачи с деплоем! 🚀


