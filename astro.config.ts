import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tonyblu331.github.io',
  base: '/dental-melchor/',
  vite: {
    plugins: [tailwindcss()],
  },
});
