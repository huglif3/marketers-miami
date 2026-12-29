import type { APIRoute } from 'astro';
import { playbookMarkdown } from '../../content/markdown';
import { getPlaybooks } from '../../content/playbooks';

export async function getStaticPaths() {
  const playbooks = await getPlaybooks();
  return playbooks.map((playbook) => ({ params: { slug: playbook.id } }));
}

export const GET: APIRoute = async ({ params }) => {
  const playbook = (await getPlaybooks()).find((item) => item.id === params.slug);
  if (!playbook) return new Response('Not found', { status: 404 });
  return new Response(playbookMarkdown(playbook), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
