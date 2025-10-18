# 🎨 SkillLink Design System

## Обзор

Дизайн-система SkillLink создана для обеспечения консистентности, доступности и современного пользовательского опыта во всех компонентах приложения.

## 🎯 Принципы дизайна

### 1. **Простота и ясность**
- Минималистичный интерфейс без лишних элементов
- Понятная навигация и интуитивные действия
- Фокус на содержании, а не на декорациях

### 2. **Мобильность в первую очередь**
- Адаптивный дизайн для всех устройств
- Touch-friendly элементы управления
- Оптимизация для Telegram WebApp

### 3. **Доступность**
- Высокий контраст для читаемости
- Поддержка reduced motion
- Семантическая разметка

### 4. **Современность**
- Градиенты и тени для глубины
- Плавные анимации и переходы
- Актуальные паттерны дизайна

## 🎨 Цветовая палитра

### Основные цвета
```css
--primary: #7C3AED          /* Основной фиолетовый */
--secondary: #EC4899        /* Розовый акцент */
--info: #3B82F6             /* Синий для информации */
--success: #10B981          /* Зеленый для успеха */
--warning: #F59E0B          /* Оранжевый для предупреждений */
--error: #EF4444            /* Красный для ошибок */
```

### Градации серого
```css
--gray-50: #F9FAFB          /* Очень светлый фон */
--gray-100: #F3F4F6         /* Светлый фон */
--gray-200: #E5E7EB         /* Границы */
--gray-300: #D1D5DB         /* Разделители */
--gray-400: #9CA3AF         /* Placeholder */
--gray-500: #6B7280         /* Вторичный текст */
--gray-600: #4B5563         /* Основной текст */
--gray-700: #374151         /* Заголовки */
--gray-800: #1F2937         /* Темный текст */
--gray-900: #111827         /* Самый темный */
```

### Фоновые цвета
```css
--bg-primary: #FFFFFF       /* Основной фон */
--bg-secondary: #F9FAFB     /* Вторичный фон */
--bg-elevated: #FFFFFF      /* Возвышенные элементы */
--bg-overlay: rgba(0,0,0,0.5) /* Наложения */
```

## 📏 Типографика

### Размеры шрифтов
```css
--text-xs: 0.75rem         /* 12px - Мелкие метки */
--text-sm: 0.875rem        /* 14px - Вторичный текст */
--text-base: 1rem          /* 16px - Основной текст */
--text-lg: 1.125rem        /* 18px - Крупный текст */
--text-xl: 1.25rem         /* 20px - Заголовки */
--text-2xl: 1.5rem         /* 24px - Крупные заголовки */
--text-3xl: 1.875rem       /* 30px - Очень крупные заголовки */
```

### Веса шрифтов
```css
--font-normal: 400          /* Обычный текст */
--font-medium: 500          /* Выделенный текст */
--font-semibold: 600        /* Полужирный */
--font-bold: 700            /* Жирный */
```

### Межстрочные интервалы
```css
--leading-tight: 1.25       /* Плотный интервал */
--leading-normal: 1.5       /* Обычный интервал */
--leading-relaxed: 1.625    /* Расслабленный интервал */
```

## 📐 Отступы и размеры

### Базовые отступы
```css
--space-1: 0.25rem         /* 4px */
--space-2: 0.5rem          /* 8px */
--space-3: 0.75rem         /* 12px */
--space-4: 1rem            /* 16px */
--space-5: 1.25rem         /* 20px */
--space-6: 1.5rem          /* 24px */
--space-8: 2rem            /* 32px */
--space-10: 2.5rem         /* 40px */
```

### Радиусы скругления
```css
--radius-sm: 0.125rem      /* 2px - Мелкие элементы */
--radius-md: 0.375rem      /* 6px - Кнопки */
--radius-lg: 0.5rem        /* 8px - Карточки */
--radius-xl: 0.75rem       /* 12px - Контейнеры */
--radius-2xl: 1rem         /* 16px - Панели */
--radius-full: 9999px      /* Полное скругление */
```

## 🎭 Тени и эффекты

### Тени
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

### Переходы
```css
--transition-fast: 150ms ease-in-out
--transition-normal: 200ms ease-in-out
--transition-slow: 300ms ease-in-out
```

## 🧩 Компоненты

### Кнопки

#### Основная кнопка
```css
.btn {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
  font-weight: var(--font-semibold);
  border: none;
  cursor: pointer;
  transition: var(--transition-normal);
}
```

#### Вторичная кнопка
```css
.btn-secondary {
  background: var(--bg-elevated);
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
}
```

#### Кнопки действий
```css
.btn-success { background: linear-gradient(135deg, var(--success) 0%, #059669 100%); }
.btn-danger { background: linear-gradient(135deg, var(--error) 0%, #DC2626 100%); }
.btn-warning { background: linear-gradient(135deg, var(--warning) 0%, #D97706 100%); }
```

### Карточки

#### Карточка навыка
```css
.skill-card {
  background: var(--bg-elevated);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-2xl);
  padding: var(--space-6);
  margin-bottom: var(--space-4);
  box-shadow: var(--shadow-md);
  transition: var(--transition-normal);
}
```

#### Карточка профиля
```css
.profile-card {
  background: var(--bg-elevated);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-2xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}
```

### Аватары

#### Малый аватар (в карточках)
```css
.skill-card-avatar {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: var(--font-semibold);
}
```

#### Большой аватар (в профиле)
```css
.profile-avatar-large {
  width: 120px;
  height: 120px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  box-shadow: var(--shadow-lg);
}
```

### Табы

#### Табы навыков/активностей
```css
.skills-tabs, .activities-tabs {
  display: flex;
  gap: var(--space-2);
  background: var(--gray-100);
  padding: var(--space-1);
  border-radius: var(--radius-lg);
}

.skill-tab, .activity-tab {
  flex: 1;
  padding: var(--space-3) var(--space-4);
  border: none;
  background: transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-normal);
}

.skill-tab.active, .activity-tab.active {
  background: var(--bg-elevated);
  color: var(--primary);
  box-shadow: var(--shadow-sm);
}
```

### Состояния

#### Пустые состояния
```css
.empty-state {
  text-align: center;
  padding: var(--space-10) var(--space-6);
  color: var(--gray-500);
}

.empty-state-icon {
  font-size: var(--text-4xl);
  margin-bottom: var(--space-4);
}

.empty-state-title {
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--gray-700);
  margin-bottom: var(--space-2);
}

.empty-state-description {
  font-size: var(--text-base);
  color: var(--gray-500);
  line-height: var(--leading-relaxed);
  max-width: 300px;
  margin: 0 auto;
}
```

#### Статусы заявок
```css
.session-status.status-pending {
  background: linear-gradient(135deg, var(--warning) 0%, #D97706 100%);
  color: white;
}

.session-status.status-agreed {
  background: linear-gradient(135deg, var(--success) 0%, #059669 100%);
  color: white;
}

.session-status.status-rejected {
  background: linear-gradient(135deg, var(--error) 0%, #DC2626 100%);
  color: white;
}
```

## 📱 Адаптивность

### Брейкпоинты
```css
/* Мобильные устройства */
@media (min-width: 768px) {
  /* Планшеты */
}

@media (min-width: 1024px) {
  /* Десктопы */
}
```

### Мобильные особенности
- Touch-friendly размеры кнопок (минимум 44px)
- Адаптивные отступы и размеры
- Оптимизация для вертикальной прокрутки

## ♿ Доступность

### Контрастность
- Все тексты соответствуют WCAG AA (контраст 4.5:1)
- Интерактивные элементы имеют контраст 3:1

### Анимации
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Семантика
- Использование правильных HTML тегов
- ARIA атрибуты для интерактивных элементов
- Поддержка навигации с клавиатуры

## 🎨 Градиенты

### Основные градиенты
```css
/* Primary gradient */
background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);

/* Success gradient */
background: linear-gradient(135deg, var(--success) 0%, #059669 100%);

/* Info gradient */
background: linear-gradient(135deg, var(--info) 0%, #2563EB 100%);

/* Warning gradient */
background: linear-gradient(135deg, var(--warning) 0%, #D97706 100%);

/* Error gradient */
background: linear-gradient(135deg, var(--error) 0%, #DC2626 100%);
```

## 📋 Чек-лист для разработчиков

### ✅ Перед внедрением компонента
- [ ] Использует CSS переменные из дизайн-системы
- [ ] Соответствует принципам доступности
- [ ] Протестирован на мобильных устройствах
- [ ] Имеет состояния hover/focus
- [ ] Поддерживает reduced motion

### ✅ Проверка качества
- [ ] Контрастность текста соответствует стандартам
- [ ] Размеры touch-элементов не менее 44px
- [ ] Плавные анимации и переходы
- [ ] Консистентные отступы и размеры
- [ ] Семантическая разметка

## 🔄 Обновления

При обновлении дизайн-системы:
1. Обновить CSS переменные
2. Проверить все компоненты на совместимость
3. Обновить документацию
4. Протестировать на всех устройствах

---

*Документ создан: $(date)*
*Версия дизайн-системы: 1.0*