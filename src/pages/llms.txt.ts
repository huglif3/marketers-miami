import type { APIRoute } from 'astro';
import { getBlogPosts } from '../content/blog';
import { llmsText } from '../content/markdown';
import { getPlaybooks } from '../content/playbooks';

export const GET: APIRoute = async () =>
  new Response(llmsText(await getPlaybooks(), await getBlogPosts()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
