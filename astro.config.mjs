// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://getlowkey.app',
  // Enable sitemap for better SEO
  sitemap: {
    // Don't index error pages
    exclude: ['/error*'],
  },
});
