import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'https://backend.ascww.org',
        changeOrigin: true,
        secure: false, // In case of SSL issues, but usually fine
        // rewrite: (path) => path.replace(/^\/api/, ''), // Don't rewrite if backend expects /api
        // The backend URL is https://backend.ascww.org/api/news, so we proxy /api -> https://backend.ascww.org/api
        // Wait, if I proxy /api to https://backend.ascww.org, then /api/news goes to https://backend.ascww.org/api/news.
        // This seems correct.
      }
    }
  }
});
