#!/bin/bash

# Скрипт для тестирования API SkillLink

API_URL="http://localhost:4000"

echo "🧪 Тестирование SkillLink API"
echo "=============================="

# 1. Health check
echo -e "\n1️⃣ Health Check"
curl -s "$API_URL/health" | jq .

# 2. Создание пользователя
echo -e "\n2️⃣ Создание пользователя"
USER_RESPONSE=$(curl -s -X POST "$API_URL/auth/telegram" \
  -H "Content-Type: application/json" \
  -d '{
    "telegramId": "999999999",
    "username": "testuser",
    "name": "Тестовый Пользователь",
    "city": "Москва"
  }')
echo "$USER_RESPONSE" | jq .
USER_ID=$(echo "$USER_RESPONSE" | jq -r '.id')
echo "User ID: $USER_ID"

# 3. Получение профиля
echo -e "\n3️⃣ Получение профиля"
curl -s "$API_URL/users/me/999999999" | jq .

# 4. Создание навыка
echo -e "\n4️⃣ Создание навыка"
curl -s -X POST "$API_URL/skills" \
  -H "Content-Type: application/json" \
  -d "{
    \"userId\": $USER_ID,
    \"title\": \"Тестовый навык\",
    \"description\": \"Описание тестового навыка\",
    \"tags\": [\"тест\", \"api\"],
    \"mode\": \"GIVE\"
  }" | jq .

# 5. Получение списка навыков
echo -e "\n5️⃣ Список навыков"
curl -s "$API_URL/skills" | jq .

# 6. Создание запроса на сессию
echo -e "\n6️⃣ Создание запроса на сессию"
SESSION_RESPONSE=$(curl -s -X POST "$API_URL/session_requests" \
  -H "Content-Type: application/json" \
  -d "{
    \"fromUserId\": $USER_ID,
    \"toUserId\": 1,
    \"proposalText\": \"Привет! Хочу позаниматься\"
  }")
echo "$SESSION_RESPONSE" | jq .
SESSION_ID=$(echo "$SESSION_RESPONSE" | jq -r '.id')

# 7. Получение моих сессий
echo -e "\n7️⃣ Мои сессии"
curl -s "$API_URL/session_requests/mine/$USER_ID" | jq .

echo -e "\n✅ Тестирование завершено!"



