import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  build: {
    target: 'esnext',
    outDir: 'dist',
    minify: 'terser',
    rollupOptions: {
      input: {
        main: './index.html',
        login: './pages/login.html',
        register: './pages/register.html',
        dashboard: './pages/dashboard.html',
        admin: './pages/admin-panel.html',
        profile: './pages/profile.html'
      }
    }
  },
  server: {
    port: 5173,
    open: '/index.html',
    cors: true
  },
  define: {
    __ENV__: JSON.stringify(process.env)
  }
});
