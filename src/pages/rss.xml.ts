import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { episodes, playbooks, posts, site } from '../content/site';

export const GET: APIRoute = (context) =>
  rss({
    title: site.name,
    description: `${site.description} Draft entries in this feed are placeholders.`,
    site: context.site ?? site.url,
    items: [
      ...posts.map((post) => ({
        title: `[Draft] ${post.title}`,
        description: post.summary,
        link: `/blog/${post.slug}`,
        categories: [post.type, 'draft'],
      })),
      ...playbooks.map((entry) => ({
        title: `[Draft] ${entry.title}`,
        description: entry.summary,
        link: `/playbooks/${entry.slug}`,
        categories: [entry.type, 'draft'],
      })),
      ...episodes.map((episode) => ({
        title: `[Draft] ${episode.title}`,
        description: episode.summary,
        link: `/podcast/${episode.slug}`,
        categories: ['AI Enabled Marketers', 'draft'],
      })),
    ],
    customData: '<language>en</language>',
  });
