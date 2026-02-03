# 3D PrintPro - Professional 3D Printing Service Platform

Професионална платформа за 3D принтиране, разработена със **Vanilla JavaScript**, **Bootstrap 5**, **Supabase** и **Vite**.

## 🎯 Основни функции

- ✅ **Многостранична приложение (MPA)** - всяка страница е отделен HTML файл
- ✅ **Модулна архитектура** - разделен код на услуги, utils и компоненти
- ✅ **Суpabase интеграция** - База данни, Аутентификация, Съхранилище
- ✅ **Управление на проекти** - Създавай, редактирай, изтривай 3D проекти
- ✅ **Администраторска панел** - Управление на потребители и проекти
- ✅ **Профилни страница** - Редактиране на профил, промяна на парола
- ✅ **Отзиви и оценки** - Система за оценяване на проекти
- ✅ **Качване на файлове** - Upload на аватари и файлове на проекти

## 📁 Структура на проекта

```
3d-printpro/
├── index.html                 # Начална страница (ROOT)
├── pages/
│   ├── login.html            # Вход
│   ├── register.html         # Регистрация
│   ├── dashboard.html        # Дашбордъ
│   ├── admin-panel.html      # Админ панел
│   └── profile.html          # Профилна страница
├── src/
│   ├── services/
│   │   ├── supabase.js       # Supabase клиент
│   │   ├── auth.js           # Аутентификация
│   │   ├── database.js       # CRUD операции
│   │   └── storage.js        # Качване на файлове
│   ├── utils/
│   │   ├── validators.js     # Валидиране на форми
│   │   ├── helpers.js        # Помощни функции
│   │   └── constants.js      # Константи
│   ├── components/           # Преизползваеми компоненти
│   └── styles/
│       ├── main.css          # Главни стилове
│       └── variables.css     # CSS променливи
├── supabase/
│   └── migrations/           # SQL миграции
├── vite.config.js           # Vite конфигурация
├── package.json             # npm зависимости
└── .env.example             # Променливи на окружението
```

## 🚀 Начало

### Изисквания
- Node.js 18+ и npm 9+
- Supabase акаунт ([supabase.com](https://supabase.com))

### Инсталация

1. **Клониране на репозиториума**
   ```bash
   git clone <repo-url>
   cd 3d-printpro
   ```

2. **Инсталиране на зависимости**
   ```bash
   npm install
   ```

3. **Настройка на Supabase**
   - Създай нов проект на [supabase.com](https://supabase.com)
   - Копирай `.env.example` в `.env.local`
   - Попълни своите Supabase URL и API ключ

4. **Стартиране на разработка сървър**
   ```bash
   npm run dev
   ```
   Отвори [http://localhost:5173](http://localhost:5173)

### Разгръщане

**На Vercel:**
```bash
npm run build
vercel --prod
```

**На Netlify:**
```bash
npm run build
netlify deploy --prod --dir=dist
```

## 📊 База данни

### Таблици

1. **profiles** - Профилни данни на потребители
2. **projects** - 3D проекти
3. **orders** - Поръчки на услуги
4. **reviews** - Отзиви и оценки

### Миграции

Всички SQL миграции са в `/supabase/migrations/`:
- `001_create_users_profile.sql` - Профили
- `002_create_projects.sql` - Проекти
- `003_create_orders.sql` - Поръчки
- `004_create_reviews.sql` - Отзиви
- `005_add_relationships_and_triggers.sql` - Връзки и тригери

Прилож миграциите в Supabase Dashboard → SQL Editor.

## 🔐 Безопасност

- ✅ Row Level Security (RLS) включена на всички таблици
- ✅ Аутентификация чрез Supabase Auth
- ✅ Управление на ролите (user / admin)
- ✅ Валидиране на входни данни
- ✅ Защита на чувствителни данни в `.env`

## 📚 技術 стак

| Слой | Технология |
|------|-----------|
| **Frontend** | Vanilla JavaScript ES6+, HTML5, CSS3 |
| **UI Framework** | Bootstrap 5.3 |
| **Bundler** | Vite 5.0 |
| **Backend** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage |

## 🛠️ Команди

```bash
# Разработка
npm run dev        # Стартирай dev сървър

# Производство
npm run build      # Изгради проекта
npm run preview    # Прегледай build локално

# Разгръщане
npm run deploy     # Разгърни на Vercel
```

## 📖 Архитектура

### Services (`src/services/`)
- **supabase.js** - Инициализация на Supabase клиент
- **auth.js** - Регистрация, вход, управление на сеанс
- **database.js** - CRUD операции за всички таблици
- **storage.js** - Качване и изтегляне на файлове

### Utils (`src/utils/`)
- **validators.js** - Валидиране на email, парола, форми
- **helpers.js** - Форматиране на дати, валути, копиране в клипборда
- **constants.js** - Константи, маршрути, съобщения

### Styles (`src/styles/`)
- **variables.css** - CSS променливи за цветове, spacing, шрифтове
- **main.css** - Главни стилове, компоненти, медия запитвания

## 💡 Примери за gebruik

### Вход на потребител
```javascript
import { loginUser } from './src/services/auth.js';

const handleLogin = async (email, password) => {
  try {
    const result = await loginUser(email, password);
    if (result.success) {
      window.location.href = '/pages/dashboard.html';
    }
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

### Качване на файл
```javascript
import { uploadAvatar } from './src/services/storage.js';

const file = document.getElementById('fileInput').files[0];
const avatarUrl = await uploadAvatar(userId, file);
```

### Вземане на проекти
```javascript
import { getUserProjects } from './src/services/database.js';

const projects = await getUserProjects(currentUserId);
```

## 🤝 Правила на архитектурата

### ✅ ТРЯБВА
- Vanilla JavaScript ES6+ (без React, Vue, TypeScript)
- Модулна структура (services, utils, components)
- Bootstrap за стилване
- ES Modules (import/export)
- JSDoc коментари за функции
- Max 300 реда на JS файл, 500 реда на CSS файл

### ❌ НЕ ТРЯБВА
- React, Vue, Angular, Svelte
- TypeScript или JSX
- CommonJS (require)
- Монолитни файлове
- Хардкодирани API ключове
- innerHTML за user data (XSS риск)

## 🐛 Отстраняване на грешки

### Supabase не се свързва?
- Проверете `.env.local` за коректни URL и ключ
- Убедитесь че Supabase проектът е активен

### Валидиране не работи?
- Проверете импортирането на `validators.js`
- Убедитесь че функциите са експортирани

### CSS не се заредил?
- Очистете браузърния кеш
- Стартирайте отново `npm run dev`

## 📝 Лицензия

MIT License - свободен за gebruik

## 👥 Контакт

- 📧 Email: info@3dprintpro.bg
- 📱 Телефон: +359 2 XXX XXXX
- 🌐 Website: [3dprintpro.bg](https://3dprintpro.bg)

---

**Разработено с ❤️ като демонстрация на современното Vanilla JS разработка**
