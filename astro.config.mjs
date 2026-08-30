// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import process from 'node:process';

// Astro/Vite evaluates astro.config.mjs in Node, but doesn't load .env files into process.env automatically before this file runs.
// We load them explicitly using Vite's loadEnv.
const env = loadEnv(process.env.NODE_ENV, process.cwd(), '');
let baseUrl='';
if(env.NODE_ENV==='production') {
    baseUrl = 'https://apideletesocialmedia.idontknowhatimdoing.com'
}else{
    baseUrl = 'http://localhost:3000'
}
console.log({baseUrl});
// https://astro.build/config
export default defineConfig({
  site: 'https://bookowski.com',
  integrations: [svelte(), sitemap()],
  vite: {
    define: {
      'import.meta.env.PUBLIC_BASE_URL': JSON.stringify(baseUrl)
    }
  }
});
