// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },

  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      provider: fontProviders.fontsource(),
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['serif']
    },
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.fontsource(),
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif']
    }
  ],
  server: {
    host: 'localhost',
    port: 4322
  },
  base: import.meta.env.DEV ? undefined : '/some-packages-with-npm/',
  site: import.meta.env.DEV
    ? 'http://localhost:4322/'
    : 'https://20essentials.github.io/some-packages-with-npm/',

  integrations: [react()]
});