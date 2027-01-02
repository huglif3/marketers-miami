import type { APIRoute } from 'astro';
import { blogMarkdown } from '../../content/markdown';
import { getBlogPosts } from '../../content/blog';

export async function getStaticPaths() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ params: { slug: post.id } }));
}

export const GET: APIRoute = async ({ params }) => {
  const post = (await getBlogPosts()).find((item) => item.id === params.slug);
  if (!post) return new Response('Not found', { status: 404 });
  return new Response(blogMarkdown(post), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
