import type { APIRoute } from 'astro';
import { llmsText } from '../content/markdown';
import { getPlaybooks } from '../content/playbooks';

export const GET: APIRoute = async () =>
  new Response(llmsText(await getPlaybooks()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
