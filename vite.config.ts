import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  // GitHub Pages serves this project from /my-pm-portfolio/; local dev stays at /.
  base: command === 'build' ? '/my-pm-portfolio/' : '/',
  plugins: [react()],
}));
