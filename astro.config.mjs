// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://augustaro.github.io';
const base = process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
