# 🚀 Инструкция по деплою SkillLink на VPS

## 📋 Информация о сервере

- **IP**: 217.114.0.151
- **ОС**: Ubuntu
- **Ресурсы**: 2 vCPU, 2 GB RAM, 15 GB NVMe
- **Пользователь**: root

## 🎯 Что будет установлено

- ✅ Node.js v20 LTS
- ✅ PostgreSQL (база данных)
- ✅ Redis (кэш, опционально)
- ✅ Nginx (веб-сервер и reverse proxy)
- ✅ PM2 (менеджер процессов для Node.js)
- ✅ Backend API (порт 4000)
- ✅ Frontend (статика через Nginx)

## 🚀 Быстрый деплой (автоматический)

### Шаг 1: Подключись к серверу

```bash
ssh root@217.114.0.151
```

### Шаг 2: Скопируй проект на сервер

**Вариант A: Через SCP (с локальной машины)**
```bash
# На локальной машине
cd /Users/rodion/Desktop
tar -czf skilllink.tar.gz SkillLink
scp skilllink.tar.gz root@217.114.0.151:/root/

# На сервере
ssh root@217.114.0.151
cd /root
tar -xzf skilllink.tar.gz
mv SkillLink skilllink
```

**Вариант B: Через Git (если репозиторий на GitHub)**
```bash
# На сервере
cd /root
git clone https://github.com/your-username/skilllink.git
```

### Шаг 3: Запусти скрипт деплоя

```bash
cd /root/skilllink
chmod +x deploy.sh
./deploy.sh
```

Скрипт автоматически:
1. Обновит систему
2. Установит все зависимости
3. Настроит PostgreSQL с базой данных
4. Установит и настроит Redis
5. Соберёт и запустит backend через PM2
6. Соберёт frontend
7. Настроит Nginx
8. Проверит работоспособность

### Шаг 4: Проверь результат

После успешного деплоя открой в браузере:
- **Frontend**: http://217.114.0.151
- **API Health**: http://217.114.0.151/health
- **API**: http://217.114.0.151/api

## 🔧 Ручной деплой (пошагово)

Если хочешь всё сделать вручную, следуй инструкциям ниже:

### 1. Обновление системы

```bash
sudo apt-get update -y
sudo apt-get upgrade -y
sudo apt-get install -y build-essential curl git wget
```

### 2. Установка Node.js v20

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version  # Проверка
npm --version
```

### 3. Установка PM2

```bash
sudo npm install -g pm2
pm2 --version
```

### 4. Установка PostgreSQL

```bash
sudo apt-get install -y postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 5. Настройка PostgreSQL

```bash
# Создание базы данных и пользователя
sudo -u postgres psql

CREATE DATABASE skilllink;
CREATE USER skilluser WITH PASSWORD 'S*tr0ngP@ss';
GRANT ALL PRIVILEGES ON DATABASE skilllink TO skilluser;
\c skilllink
GRANT ALL ON SCHEMA public TO skilluser;
\q
```

### 6. Установка Redis

```bash
sudo apt-get install -y redis-server

# Настройка Redis
sudo nano /etc/redis/redis.conf
# Раскомментируй и установи:
# maxmemory 256mb
# maxmemory-policy allkeys-lru

sudo systemctl restart redis-server
sudo systemctl enable redis-server
```

### 7. Настройка Backend

```bash
cd /root/skilllink/backend

# Создай .env файл
cat > .env << 'EOF'
PORT=4000
DATABASE_URL="postgresql://skilluser:S*tr0ngP%40ss@127.0.0.1:5432/skilllink?sslmode=disable"
NODE_ENV=production
EOF

# Установи зависимости
npm install --production

# Prisma
npm run prisma:gen
npx prisma migrate deploy

# Сборка
npm run build

# Запуск через PM2
pm2 start dist/app.js --name skilllink-api --max-memory-restart 300M
pm2 save
pm2 startup
```

### 8. Настройка Frontend

```bash
cd /root/skilllink/frontend

# Создай .env файл
cat > .env << 'EOF'
VITE_API_URL=http://217.114.0.151
EOF

# Установи зависимости и собери
npm install
npm run build
```

### 9. Установка и настройка Nginx

```bash
sudo apt-get install -y nginx

# Создай конфиг (см. файл nginx.conf в проекте)
sudo nano /etc/nginx/sites-available/skilllink.conf

# Включи сайт
sudo ln -s /etc/nginx/sites-available/skilllink.conf /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default

# Проверь и перезапусти
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### 10. Проверка

```bash
# Проверь backend
curl http://127.0.0.1:4000/health

# Проверь статус процессов
pm2 status
sudo systemctl status nginx
sudo systemctl status postgresql
```

## 🔍 Мониторинг и управление

### PM2 команды

```bash
pm2 status                    # Статус всех процессов
pm2 logs skilllink-api        # Логи backend
pm2 logs skilllink-api --lines 100  # Последние 100 строк
pm2 restart skilllink-api     # Перезапуск
pm2 stop skilllink-api        # Остановка
pm2 monit                     # Мониторинг ресурсов
```

### Nginx команды

```bash
sudo systemctl status nginx   # Статус
sudo systemctl restart nginx  # Перезапуск
sudo systemctl reload nginx   # Перезагрузка конфига
sudo nginx -t                 # Проверка конфигурации
sudo tail -f /var/log/nginx/skilllink-access.log  # Логи доступа
sudo tail -f /var/log/nginx/skilllink-error.log   # Логи ошибок
```

### PostgreSQL команды

```bash
sudo -u postgres psql         # Подключение к PostgreSQL
sudo -u postgres psql -d skilllink  # Подключение к базе skilllink
sudo systemctl status postgresql    # Статус
```

### Проверка ресурсов

```bash
free -h                       # Использование RAM
df -h                         # Использование диска
htop                          # Интерактивный монитор (установи: apt install htop)
```

## 🔄 Обновление приложения

### Автоматическое обновление

```bash
cd /root/skilllink
git pull origin main          # Если используешь Git
./deploy.sh                   # Запусти скрипт заново
```

### Ручное обновление Backend

```bash
cd /root/skilllink/backend
git pull
npm install --production
npm run prisma:gen
npx prisma migrate deploy
npm run build
pm2 restart skilllink-api
```

### Ручное обновление Frontend

```bash
cd /root/skilllink/frontend
git pull
npm install
npm run build
# Nginx автоматически начнёт раздавать новые файлы
```

## 🐛 Решение проблем

### Backend не запускается

```bash
# Проверь логи PM2
pm2 logs skilllink-api

# Проверь .env файл
cat /root/skilllink/backend/.env

# Проверь подключение к БД
cd /root/skilllink/backend
npx prisma studio  # Откроет GUI для БД
```

### Frontend не открывается

```bash
# Проверь, собрался ли frontend
ls -la /root/skilllink/frontend/dist

# Проверь логи Nginx
sudo tail -f /var/log/nginx/skilllink-error.log

# Проверь конфигурацию Nginx
sudo nginx -t
```

### База данных не работает

```bash
# Проверь статус PostgreSQL
sudo systemctl status postgresql

# Проверь подключение
sudo -u postgres psql -d skilllink -c "SELECT NOW();"

# Перезапусти PostgreSQL
sudo systemctl restart postgresql
```

### Мало памяти (RAM)

```bash
# Проверь использование
free -h
pm2 monit

# Ограничь память для backend
pm2 delete skilllink-api
pm2 start dist/app.js --name skilllink-api --max-memory-restart 300M

# Настрой swap (если нет)
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

## 🔒 Безопасность (TODO)

После базового деплоя рекомендуется:

- [ ] Настроить firewall (ufw)
- [ ] Установить SSL сертификат (Let's Encrypt)
- [ ] Настроить автоматическое обновление безопасности
- [ ] Ограничить доступ к PostgreSQL
- [ ] Настроить fail2ban
- [ ] Создать отдельного пользователя (не root)

## 📊 Мониторинг производительности

```bash
# Мониторинг в реальном времени
pm2 monit

# Использование диска
df -h

# Использование памяти
free -h

# Топ процессов
top
# или
htop
```

## 🎉 Готово!

Теперь твой SkillLink работает на VPS!

- 🌐 **Frontend**: http://217.114.0.151
- 🔌 **API**: http://217.114.0.151/api
- 💚 **Health**: http://217.114.0.151/health

Следующие шаги:
1. Настрой домен (если есть)
2. Установи SSL сертификат
3. Настрой Telegram бота с правильным WEBAPP_URL
4. Добавь мониторинг (Sentry, Grafana)

