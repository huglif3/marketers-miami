import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { blogPath, getBlogPosts } from '../content/blog';
import { getPlaybooks, inspiredByLine, playbookPath } from '../content/playbooks';
import { rooms, site } from '../content/site';

export const GET: APIRoute = async (context) => {
  const playbooks = await getPlaybooks();
  const posts = await getBlogPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: context.site ?? site.url,
    items: [
      ...posts.map((post) => ({
        title: post.data.title,
        description: post.data.summary,
        link: blogPath(post),
        pubDate: new Date(`${post.data.date}T00:00:00Z`),
        categories: ['Blog', post.data.author],
      })),
      ...playbooks.map((playbook) => ({
        title: playbook.data.title,
        description: `${playbook.data.summary} ${inspiredByLine(playbook)}. Original post: ${playbook.data.sourceUrl}`,
        link: playbookPath(playbook),
        pubDate: new Date(`${playbook.data.date}T00:00:00Z`),
        categories: ['Playbooks', playbook.data.author],
      })),
      ...rooms.map((room) => ({
        title: `${site.name} — ${room.city}`,
        description: room.summary,
        link: `/rooms/${room.slug}`,
        categories: [room.city, room.status],
      })),
    ],
    customData: '<language>en</language>',
  });
};
