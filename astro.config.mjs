import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://trishwh.github.io',
  base: '/design-agency-website',
  vite: {
    plugins: [tailwindcss()],
  },
});
