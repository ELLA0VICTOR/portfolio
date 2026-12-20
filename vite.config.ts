import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // one stylesheet, inlined into the prerendered HTML by scripts/prerender.mjs
    cssCodeSplit: false,
  },
});
