import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { validatePlaybooks } from './scripts/validate-playbooks.mjs';
import { validateBlog } from './scripts/validate-blog.mjs';
import { rehypeWrapTables } from './scripts/rehype-wrap-tables.mjs';

validatePlaybooks();
validateBlog();

export default defineConfig({
  site: 'https://marketersarena.com',
  trailingSlash: 'never',
  markdown: {
    rehypePlugins: [rehypeWrapTables],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('.md') && !page.includes('/draft-'),
    }),
  ],
  redirects: {
    '/miami': '/rooms/miami-2026',
    '/miami/program': '/rooms/miami-2026',
    '/miami/recap': '/rooms/miami-2026',
    '/cdmx': '/rooms/cdmx-2026',
    '/cdmx/recap': '/rooms/cdmx-2026',
    '/cdmx/kit': '/rooms/cdmx-2026',
    '/recap': '/rooms',
    '/recap/miami': '/rooms/miami-2026',
    '/rooms/lisbon-2026': '/rooms',
    '/rooms/lisbon-2026.md': '/rooms',
    '/rooms/buenos-aires-2024': '/rooms/buenos-aires-2025',
    '/rooms/buenos-aires-2024.md': '/rooms/buenos-aires-2025.md',
    '/rooms/seoul-2026': '/rooms/seoul-2025',
    '/rooms/seoul-2026.md': '/rooms/seoul-2025.md',
    '/playbooks/draft-playbook': '/playbooks',
    '/blog/draft-room-note': '/blog',
    '/blog/draft-roast-breakdown': '/blog',
    '/blog/draft-episode-playbook': '/blog',
    '/blog/draft-local-market-guide': '/blog',
    '/podcast/draft-episode': '/podcast',
  },
});
