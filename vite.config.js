import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  // config inline: impedisce a Vite di risalire fino a un postcss.config.js esterno al progetto
  css: { postcss: {} },
});
