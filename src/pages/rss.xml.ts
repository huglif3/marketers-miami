import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { rooms, site } from '../content/site';

export const GET: APIRoute = (context) =>
  rss({
    title: site.name,
    description: site.description,
    site: context.site ?? site.url,
    items: rooms.map((room) => ({
      title: `${site.name} — ${room.city}`,
      description: room.summary,
      link: `/rooms/${room.slug}`,
      categories: [room.city, room.status],
    })),
    customData: '<language>en</language>',
  });
