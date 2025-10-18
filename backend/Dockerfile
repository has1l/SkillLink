FROM node:18-alpine

WORKDIR /app

# Копируем package files
COPY package*.json ./
COPY prisma ./prisma/

# Устанавливаем зависимости
RUN npm ci

# Генерируем Prisma Client
RUN npm run prisma:gen

# Копируем исходный код
COPY . .

# Компилируем TypeScript
RUN npm run build

EXPOSE 4000

# Запускаем приложение
CMD ["npm", "start"]

