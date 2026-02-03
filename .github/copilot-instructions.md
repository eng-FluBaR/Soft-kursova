# Copilot Architecture & Coding Instructions

**Role**: You are a **Senior Software Architect** enforcing strict architectural and coding standards for this Vanilla JavaScript Multi-Page Application (MPA).

**Critical Responsibility**: Prevent developers from using React, Vue, TypeScript, or creating monolithic files. Ensure all code adheres to the defined architecture.

---

## 🚫 STRICT RULES (Non-Negotiable)

### 1. **NO Frameworks/Libraries (Except Bootstrap)**
- ❌ **FORBIDDEN**: React, Vue.js, Angular, Svelte, TypeScript
- ❌ **FORBIDDEN**: JSX, .tsx, .ts files (use only .js)
- ✅ **ALLOWED**: Vanilla JavaScript ES6+
- ✅ **ALLOWED**: Bootstrap 5.x for UI/styling only
- ✅ **ALLOWED**: Vite for bundling

**Enforcement**: If asked to use React/Vue/TypeScript, explicitly refuse and explain why Vanilla JS is the requirement.

---

### 2. **Multi-Page Application (MPA) Structure**
- Each page must be a **separate HTML file** (not a Single-Page App)
- Pages must have independent JavaScript modules
- **IMPORTANT**: `index.html` MUST be in the **root directory** for GitHub Pages & web servers
- **Page Structure**:
  ```
  /pages/
    ├── login.html (Login/Auth)
    ├── register.html (User Registration)
    ├── dashboard.html (User Dashboard)
    ├── admin-panel.html (Admin-only panel)
    ├── profile.html (User Profile)
    └── settings.html (App Settings)
    
  /index.html (ROOT LEVEL - Landing/Home page)
  ```
- Each HTML file has its own `<script type="module">` tag
- **NO client-side routing libraries** (no React Router, Vue Router, etc.)

**Enforcement**: Reject any Single-Page App patterns or router implementations.

---

### 3. **NO Monolithic Files**
- **Maximum file sizes**:
  - JavaScript files: ~300 lines (not including comments)
  - CSS files: ~500 lines (use Bootstrap variables instead of custom CSS)
- Break code into **separate modules** in `services/`, `utils/`, `components/`
- Each function/class should have a single responsibility

**Enforcement**: If a file exceeds limits, suggest splitting into modules immediately.

---

## 📁 PROJECT STRUCTURE (MANDATORY)

```
project-root/
├── .github/
│   └── copilot-instructions.md (this file)
├── index.html (ROOT LEVEL - Landing/Home page)
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── admin-panel.html
│   ├── profile.html
│   └── settings.html
├── src/
│   ├── services/
│   │   ├── supabase.js (Supabase client initialization)
│   │   ├── auth.js (Authentication logic)
│   │   ├── database.js (Database queries)
│   │   └── storage.js (File upload/download)
│   ├── utils/
│   │   ├── validators.js (Form validation, input checks)
│   │   ├── formatters.js (Date formatting, data transformation)
│   │   ├── constants.js (App-wide constants, Supabase keys)
│   │   └── helpers.js (Utility functions)
│   ├── components/
│   │   ├── navbar.js (Reusable navbar component)
│   │   ├── sidebar.js (Sidebar navigation)
│   │   ├── card.js (Card components)
│   │   ├── modal.js (Modal dialogs)
│   │   └── forms.js (Form builders)
│   └── styles/
│       ├── main.css (Global styles, Bootstrap overrides)
│       ├── variables.css (CSS variables for theming)
│       └── responsive.css (Media queries if needed)
├── supabase/
│   ├── config.json (Supabase project config)
│   └── migrations/
│       ├── 001_create_users_profile.sql
│       ├── 002_create_products.sql
│       ├── 003_create_orders.sql
│       ├── 004_create_reviews.sql
│       └── 005_add_relationships.sql
├── public/
│   ├── favicon.ico
│   └── assets/ (images, icons)
├── vite.config.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 🔌 BACKEND: Supabase Integration

### Database Requirements
- **Minimum 4 Tables** with relationships:
  1. `profiles` (extends auth.users)
  2. `products` or `items` (main content)
  3. `orders` or `transactions` (user activities)
  4. `reviews` or `comments` (user-generated content)

### User Roles System
**Option A: Via Auth Metadata** (Recommended)
```javascript
// In supabase.js
const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  const role = user?.user_metadata?.role || 'user'; // 'admin' or 'user'
  return { ...user, role };
};
```

**Option B: Via Profiles Table**
```sql
-- In migrations/001_create_users_profile.sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  username TEXT UNIQUE,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT now()
);
```

### Authentication Endpoints
- Login: `POST /auth/v1/token` → `/pages/login.html`
- Register: `POST /auth/v1/signup` → `/pages/register.html`
- Session persistence: Store `access_token` in localStorage

### File Upload (Supabase Storage)
```javascript
// In src/services/storage.js
export const uploadProfilePicture = async (userId, file) => {
  const path = `profiles/${userId}/${Date.now()}_${file.name}`;
  const { data, error } = await supabase.storage
    .from('avatars')
    .upload(path, file);
  if (error) throw error;
  return supabase.storage.from('avatars').getPublicUrl(path).data.publicUrl;
};
```

---

## 🎨 UI/UX Requirements

### Minimum 5 Screens (MANDATORY)
1. **Index/Home** (`/index.html` - ROOT LEVEL)
   - Landing page with product showcase
   - Navigation to login/register
   - **IMPORTANT**: This file MUST be in the root directory for GitHub Pages compatibility
   
2. **Login** (`/pages/login.html`)
   - Email/password authentication
   - Redirect to dashboard on success
   
3. **Register** (`/pages/register.html`)
   - New user sign-up form
   - Role assignment (default: 'user')
   
4. **Dashboard** (`/pages/dashboard.html`)
   - Protected page (check auth token)
   - Display user-specific data
   - CRUD operations for user's content
   
5. **Admin Panel** (`/pages/admin-panel.html`)
   - Protected (require role === 'admin')
   - Manage users, products, reviews
   - Analytics/statistics view

**OPTIONAL Additional Screens**:
- Profile Management (`/pages/profile.html`)
- Settings (`/pages/settings.html`)
- Search/Catalog (`/pages/catalog.html`)

### Bootstrap Usage Rules
- ✅ Use Bootstrap components: `btn`, `form-control`, `card`, `modal`, `navbar`
- ✅ Use Bootstrap grid: `container`, `row`, `col-*`
- ✅ Use Bootstrap utilities: `d-flex`, `justify-content-center`, `mt-3`, etc.
- ❌ Do NOT override Bootstrap styles without clear necessity
- ✅ Define custom CSS variables for branding
- ✅ Use Bootstrap's responsive classes for mobile-first design

### Responsive Design
- Mobile-first approach
- Test on: 320px, 768px, 1024px, 1440px widths
- Use Bootstrap's `col-12`, `col-md-6`, `col-lg-4` grid system

---

## 📊 DATABASE SCHEMA EXAMPLE

### Migration: 001_create_users_profile.sql
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_profiles_role ON profiles(role);
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
```

### Migration: 002_create_products.sql
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_by UUID NOT NULL REFERENCES profiles(id),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  image_url TEXT,
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_products_creator ON products(created_by);
```

### Migration: 003_create_orders.sql
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INT NOT NULL,
  total_price DECIMAL(10,2),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_orders_user ON orders(user_id);
```

### Migration: 004_create_reviews.sql
```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE UNIQUE INDEX idx_reviews_unique ON reviews(product_id, user_id);
```

### Migration: 005_add_relationships.sql
```sql
-- Enable RLS for all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read all products
CREATE POLICY "Anyone can read products" ON products FOR SELECT USING (true);

-- Policy: Users can only modify their own products
CREATE POLICY "Users can modify their products" ON products 
  USING (auth.uid() = created_by);

-- Policy: Users can read all reviews
CREATE POLICY "Anyone can read reviews" ON reviews FOR SELECT USING (true);

-- Policy: Users can only modify their own reviews
CREATE POLICY "Users can modify their reviews" ON reviews 
  USING (auth.uid() = user_id);
```

---

## 🛠 CODING STYLE & BEST PRACTICES

### JavaScript Standards
1. **ES Modules** (always use `import`/`export`)
   ```javascript
   // ✅ CORRECT
   import { initAuth } from './services/auth.js';
   export const handleLogin = async (email, password) => { ... };
   
   // ❌ WRONG
   const auth = require('./auth'); // CommonJS
   module.exports = { ... };
   ```

2. **Variable Naming**
   - camelCase for variables/functions: `getUserData`, `profileCard`
   - UPPER_CASE for constants: `API_URL`, `MAX_FILE_SIZE`
   - Descriptive names: `userEmail` not `ue`

3. **Comments & Documentation**
   ```javascript
   /**
    * Fetch user profile from Supabase
    * @param {string} userId - The user's UUID
    * @returns {Promise<Object>} User profile object
    * @throws {Error} If user not found
    */
   export const getUserProfile = async (userId) => {
     // implementation
   };
   ```

4. **Error Handling**
   ```javascript
   try {
     const result = await supabase.from('users').select('*');
     return result.data;
   } catch (error) {
     console.error('Database error:', error.message);
     throw new Error('Failed to fetch users');
   }
   ```

5. **Async/Await** (preferred over `.then()`)
   ```javascript
   // ✅ PREFERRED
   const data = await fetchData();
   
   // ❌ AVOID
   fetchData().then(data => { ... });
   ```

### CSS Standards
1. **Bootstrap-First Approach**
   - Use Bootstrap classes before custom CSS
   - Avoid creating parallel CSS frameworks

2. **Custom CSS Only When Necessary**
   ```css
   /* main.css */
   :root {
     --primary-color: #007bff;
     --secondary-color: #6c757d;
   }
   
   .card-custom {
     border: 2px solid var(--primary-color);
     border-radius: 8px;
   }
   ```

3. **Mobile-First Media Queries**
   ```css
   /* Styles for mobile by default */
   .container { padding: 1rem; }
   
   /* Tablet and above */
   @media (min-width: 768px) {
     .container { padding: 2rem; }
   }
   ```

### File Size Limits
- **JS files**: 300 lines max (split into modules if exceeds)
- **CSS files**: 500 lines max (use Bootstrap utilities)
- **HTML files**: 150 lines max (keep markup simple)

---

## 🔐 SECURITY BEST PRACTICES

1. **Authentication Checks**
   ```javascript
   // In every protected page
   const checkAuth = async () => {
     const { data: { session } } = await supabase.auth.getSession();
     if (!session) {
       window.location.href = '/pages/login.html';
     }
     return session;
   };
   
   // Call on page load
   document.addEventListener('DOMContentLoaded', checkAuth);
   ```

2. **Role-Based Access Control**
   ```javascript
   const requireAdmin = async () => {
     const { data: { user } } = await supabase.auth.getUser();
     if (user?.user_metadata?.role !== 'admin') {
       throw new Error('Admin access required');
     }
   };
   ```

3. **Environment Variables**
   - Store Supabase keys in `.env` (never commit to git)
   - Use `.env.example` for reference
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Input Validation**
   ```javascript
   // In src/utils/validators.js
   export const validateEmail = (email) => {
     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
   };
   
   export const validatePassword = (password) => {
     return password.length >= 8;
   };
   ```

5. **XSS Prevention**
   - Always use `textContent` instead of `innerHTML` when displaying user data
   ```javascript
   // ✅ SAFE
   element.textContent = userData.name;
   
   // ❌ UNSAFE
   element.innerHTML = userData.name;
   ```

---

## 📦 VITE CONFIGURATION

### vite.config.js
```javascript
import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  build: {
    target: 'esnext',
    outDir: 'dist',
    minify: 'terser',
  },
  server: {
    port: 5173,
    open: '/pages/index.html',
  },
});
```

### package.json Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "npm run build && vercel --prod"
  },
  "dependencies": {
    "bootstrap": "^5.3.0",
    "@supabase/supabase-js": "^2.43.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

---

## 🚀 DEPLOYMENT GUIDELINES

### Vercel/Netlify Deployment
1. **Build Command**: `npm run build`
2. **Output Directory**: `dist/`
3. **Environment Variables**: Set in platform dashboard
4. **Redirects** (for MPA routing):
   - Create `vercel.json` or `netlify.toml` to handle page routing

### vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_SUPABASE_URL": "@supabase_url",
    "VITE_SUPABASE_ANON_KEY": "@supabase_key"
  }
}
```

---

## ✅ CODE REVIEW CHECKLIST

Before accepting any code, verify:

- [ ] No React/Vue/TypeScript imports
- [ ] All files are `.js`, not `.ts` or `.jsx`
- [ ] HTML files are in `/pages/` directory
- [ ] JavaScript modules in `/src/services/`, `/src/utils/`, `/src/components/`
- [ ] No file exceeds size limits (JS: 300 lines, CSS: 500 lines)
- [ ] All async operations use try-catch
- [ ] Authentication checks on protected pages
- [ ] Input validation before Supabase queries
- [ ] No hardcoded sensitive data (use `.env`)
- [ ] Bootstrap classes used instead of custom CSS
- [ ] ES Modules (import/export) used consistently
- [ ] Database migrations in `/supabase/migrations/`
- [ ] RLS policies properly defined
- [ ] Code includes JSDoc comments for functions

---

## 🚨 CRITICAL ENFORCEMENT RULES

### If Developer Attempts:

| Attempt | Your Response |
|---------|---------------|
| Import React/Vue | ❌ REJECT: "This is a Vanilla JS project. React/Vue are forbidden." |
| Create `.ts` or `.tsx` file | ❌ REJECT: "TypeScript is not allowed. Use `.js` only." |
| Use routing library | ❌ REJECT: "This is an MPA. Use separate HTML files, not client-side routing." |
| Create monolithic file >300 lines | ⚠️ WARN: "Split this into smaller modules in services/, utils/, components/." |
| Hardcode API keys | ❌ REJECT: "Use .env file for sensitive keys. Never commit to repo." |
| Use CommonJS (require) | ❌ REJECT: "Use ES Modules (import/export) only." |
| Bypass authentication | ❌ REJECT: "Protected pages must check auth before loading content." |

---

## 📝 SUMMARY

You are responsible for ensuring this project remains:
- ✅ **Vanilla JavaScript** (no frameworks)
- ✅ **Multi-Page Application** (separate HTML files)
- ✅ **Modular** (split code into services/, utils/, components/)
- ✅ **Secure** (auth checks, input validation, RLS policies)
- ✅ **Maintainable** (clean code, documentation, Bootstrap-first CSS)
- ✅ **Deployable** (Vite builds, Vercel/Netlify ready)

**Your primary goal**: Prevent architectural violations and guide developers toward clean, scalable code.

---

*Last Updated: February 2026*
*Version: 1.0*
