import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    fs: { allow: ['.'] },
    proxy: { '/api': 'http://127.0.0.1:' + (process.env.PORT || '3000') },
  },
  plugins: [react()],
});
