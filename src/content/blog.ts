import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export const blogIntro = 'Notes and guides from Marketers in the Arena.';
export const blogEmpty = 'New posts will land here as they are added.';

export async function getBlogPosts() {
  const entries = await getCollection('blog');
  return entries.sort((a, b) => {
    if (a.data.date === b.data.date) return a.data.title.localeCompare(b.data.title);
    return a.data.date < b.data.date ? 1 : -1;
  });
}

export function blogPath(post: BlogPost) {
  return `/blog/${post.id}`;
}

export function formatBlogDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
