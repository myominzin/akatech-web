import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:process.env.SITE_URL || undefined,integrations:process.env.SITE_URL?[sitemap()]:[],trailingSlash:'always',vite:{server:{proxy:{'/api/contact':'http://127.0.0.1:3001'}}}});
