#!/bin/bash
set -e  # Остановить выполнение при любой ошибке

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🚀 SkillLink - Скрипт автоматического деплоя на VPS"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Переменные окружения
VPS_IP="217.114.0.151"
DB_NAME="skilllink"
DB_USER="skilluser"
DB_PASS="S*tr0ngP@ss"
DB_PASS_ENCODED="S*tr0ngP%40ss"  # URL-encoded пароль для DATABASE_URL
PROJECT_DIR="/root/skilllink"
BACKEND_PORT="4000"

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_step() {
    echo -e "${GREEN}[STEP]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 1. Обновление системных пакетов
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Обновление системных пакетов..."
sudo apt-get update -y
sudo apt-get upgrade -y

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 2. Установка необходимых зависимостей
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Установка build-essentials, curl, git..."
sudo apt-get install -y build-essential curl git wget software-properties-common

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 3. Установка Node.js v20 LTS
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Установка Node.js v20 LTS..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
    print_step "Node.js установлен: $(node --version)"
else
    print_warning "Node.js уже установлен: $(node --version)"
fi

# Установка PM2 глобально
print_step "Установка PM2 (менеджер процессов)..."
sudo npm install -g pm2

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 4. Установка PostgreSQL
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Установка PostgreSQL..."
if ! command -v psql &> /dev/null; then
    sudo apt-get install -y postgresql postgresql-contrib
    sudo systemctl start postgresql
    sudo systemctl enable postgresql
    print_step "PostgreSQL установлен"
else
    print_warning "PostgreSQL уже установлен"
fi

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 5. Настройка PostgreSQL: создание БД и пользователя
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Настройка PostgreSQL базы данных..."
sudo -u postgres psql -tc "SELECT 1 FROM pg_database WHERE datname = '$DB_NAME'" | grep -q 1 || \
    sudo -u postgres psql -c "CREATE DATABASE $DB_NAME;"

sudo -u postgres psql -tc "SELECT 1 FROM pg_user WHERE usename = '$DB_USER'" | grep -q 1 || \
    sudo -u postgres psql -c "CREATE USER $DB_USER WITH PASSWORD '$DB_PASS';"

sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;"
sudo -u postgres psql -d $DB_NAME -c "GRANT ALL ON SCHEMA public TO $DB_USER;"

print_step "База данных '$DB_NAME' и пользователь '$DB_USER' настроены"

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 6. Установка Redis (опционально)
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Установка Redis..."
if ! command -v redis-server &> /dev/null; then
    sudo apt-get install -y redis-server
    
    # Настройка Redis: ограничение памяти до 256MB
    sudo sed -i 's/# maxmemory <bytes>/maxmemory 256mb/' /etc/redis/redis.conf
    sudo sed -i 's/# maxmemory-policy noeviction/maxmemory-policy allkeys-lru/' /etc/redis/redis.conf
    
    sudo systemctl restart redis-server
    sudo systemctl enable redis-server
    print_step "Redis установлен и настроен"
else
    print_warning "Redis уже установлен"
fi

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 7. Клонирование репозитория (если ещё не склонирован)
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Проверка проекта в $PROJECT_DIR..."
if [ ! -d "$PROJECT_DIR" ]; then
    print_error "Проект не найден в $PROJECT_DIR"
    print_warning "Скопируй проект вручную на сервер или склонируй из Git:"
    print_warning "  git clone <YOUR_REPO_URL> $PROJECT_DIR"
    exit 1
else
    print_step "Проект найден в $PROJECT_DIR"
fi

cd $PROJECT_DIR

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 8. Настройка Backend
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Настройка Backend..."
cd $PROJECT_DIR/backend

# Создание .env файла для backend
print_step "Создание .env файла для backend..."
cat > .env << EOF
PORT=$BACKEND_PORT
DATABASE_URL="postgresql://$DB_USER:$DB_PASS_ENCODED@127.0.0.1:5432/$DB_NAME?sslmode=disable"
NODE_ENV=production
EOF

# Установка зависимостей
print_step "Установка npm зависимостей для backend..."
npm install --production

# Генерация Prisma Client
print_step "Генерация Prisma Client..."
npm run prisma:gen

# Выполнение миграций БД
print_step "Выполнение миграций базы данных..."
npx prisma migrate deploy

# Сборка TypeScript проекта
print_step "Сборка backend..."
npm run build

# Остановка старого процесса PM2 (если есть)
pm2 delete skilllink-api 2>/dev/null || true

# Запуск backend через PM2
print_step "Запуск backend через PM2..."
pm2 start dist/app.js --name skilllink-api --max-memory-restart 300M
pm2 save
pm2 startup

print_step "Backend запущен!"

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 9. Настройка Frontend
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Настройка Frontend..."
cd $PROJECT_DIR/frontend

# Создание .env файла для frontend
print_step "Создание .env файла для frontend..."
cat > .env << EOF
VITE_API_URL=http://$VPS_IP
EOF

# Установка зависимостей и сборка
print_step "Установка npm зависимостей для frontend..."
npm install

print_step "Сборка frontend..."
npm run build

print_step "Frontend собран в папку dist/"

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 10. Установка и настройка Nginx
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Установка Nginx..."
if ! command -v nginx &> /dev/null; then
    sudo apt-get install -y nginx
    print_step "Nginx установлен"
else
    print_warning "Nginx уже установлен"
fi

# Создание конфигурации Nginx
print_step "Создание конфигурации Nginx..."
sudo tee /etc/nginx/sites-available/skilllink.conf > /dev/null << 'EOF'
# Кэширование для статики
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=static_cache:10m max_size=100m inactive=60m use_temp_path=off;

# Backend API
upstream backend {
    server 127.0.0.1:4000;
    keepalive 64;
}

server {
    listen 80;
    server_name 217.114.0.151;
    
    # Логи
    access_log /var/log/nginx/skilllink-access.log;
    error_log /var/log/nginx/skilllink-error.log;
    
    # Ограничение размера загружаемых файлов
    client_max_body_size 10M;
    
    # Frontend (статика)
    location / {
        root /root/skilllink/frontend/dist;
        try_files $uri $uri/ /index.html;
        
        # Кэширование статики
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
    
    # Backend API
    location /api {
        rewrite ^/api/(.*) /$1 break;
        proxy_pass http://backend;
        proxy_http_version 1.1;
        
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        proxy_cache_bypass $http_upgrade;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # Прямой доступ к health check
    location /health {
        proxy_pass http://backend/health;
        proxy_http_version 1.1;
        access_log off;
    }
    
    # Безопасность: скрыть версию Nginx
    server_tokens off;
}
EOF

# Включение сайта
print_step "Включение сайта в Nginx..."
sudo ln -sf /etc/nginx/sites-available/skilllink.conf /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Создание директории для кэша
sudo mkdir -p /var/cache/nginx
sudo chown -R www-data:www-data /var/cache/nginx

# Проверка конфигурации Nginx
print_step "Проверка конфигурации Nginx..."
sudo nginx -t

# Перезагрузка Nginx
print_step "Перезагрузка Nginx..."
sudo systemctl restart nginx
sudo systemctl enable nginx

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 11. Проверка работоспособности
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print_step "Проверка работоспособности..."

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Проверка Backend
print_step "Проверка Backend API..."
sleep 3
HEALTH_CHECK=$(curl -s http://127.0.0.1:$BACKEND_PORT/health || echo "fail")
if echo "$HEALTH_CHECK" | grep -q "ok"; then
    echo -e "${GREEN}✓${NC} Backend работает: $HEALTH_CHECK"
else
    print_error "Backend не отвечает на /health"
    echo "Логи PM2: pm2 logs skilllink-api"
fi

# Проверка Nginx
print_step "Проверка Nginx..."
if sudo systemctl is-active --quiet nginx; then
    echo -e "${GREEN}✓${NC} Nginx работает"
else
    print_error "Nginx не запущен"
fi

# Проверка PostgreSQL
print_step "Проверка PostgreSQL..."
if sudo systemctl is-active --quiet postgresql; then
    echo -e "${GREEN}✓${NC} PostgreSQL работает"
else
    print_error "PostgreSQL не запущен"
fi

# Проверка Redis
print_step "Проверка Redis..."
if sudo systemctl is-active --quiet redis-server; then
    echo -e "${GREEN}✓${NC} Redis работает"
else
    print_warning "Redis не запущен"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}🎉 ДЕПЛОЙ ЗАВЕРШЁН УСПЕШНО!${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📱 Frontend:  http://$VPS_IP"
echo "🔌 Backend API: http://$VPS_IP/api"
echo "💚 Health Check: http://$VPS_IP/health"
echo ""
echo "🔧 Полезные команды:"
echo "  pm2 status              - статус процессов"
echo "  pm2 logs skilllink-api  - логи backend"
echo "  pm2 restart skilllink-api - перезапуск backend"
echo "  sudo systemctl status nginx - статус Nginx"
echo "  sudo nginx -t           - проверка конфига Nginx"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

