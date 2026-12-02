import type { APIRoute } from 'astro';
import { roomMarkdown } from '../../content/markdown';
import { rooms } from '../../content/site';

export function getStaticPaths() {
  return rooms.map((room) => ({ params: { slug: room.slug } }));
}

export const GET: APIRoute = ({ params }) => {
  const room = rooms.find((item) => item.slug === params.slug);
  if (!room) return new Response('Not found', { status: 404 });
  return new Response(roomMarkdown(room), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
