import { defineConfig } from 'astro/config';

// Once you have a real address (a *.pages.dev URL or your own domain),
// add:  site: 'https://your-address-here',
export default defineConfig({
  // The section was renamed from Books to Reading; keep old links working.
  redirects: {
    '/thoughts/category/books': '/thoughts/category/reading',
    // The Trail Thoughts index was folded into the homepage.
    '/thoughts': '/',
  },
});
