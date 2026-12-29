import { getCollection, type CollectionEntry } from 'astro:content';

export type Playbook = CollectionEntry<'playbooks'>;

export const playbooksIntro = 'Practical marketing plays, curated from marketers on X.';
export const playbooksEmpty = 'New plays will land here as they are added.';
export const playbooksNote =
  'Our write-ups of tactics these marketers shared publicly, with credit and a link to each original post.';
export const playbooksNoteShort =
  'Our write-up of a tactic this marketer shared publicly, with credit and a link to the original post.';
export const playbooksIndexLede = `${playbooksIntro} ${playbooksNote}`;

export function keepHyphenatedWords(text: string) {
  return text.replaceAll('write-ups', 'write\u2011ups').replaceAll('write-up', 'write\u2011up');
}

export async function getPlaybooks() {
  const entries = await getCollection('playbooks');
  return entries.sort((a, b) => {
    if (a.data.date === b.data.date) return a.data.title.localeCompare(b.data.title);
    return a.data.date < b.data.date ? 1 : -1;
  });
}

export function playbookPath(playbook: Playbook) {
  return `/playbooks/${playbook.id}`;
}

export function formatHandle(handle: string) {
  return handle.startsWith('@') ? handle : `@${handle}`;
}

export function creditLine(playbook: Playbook) {
  const handle = formatHandle(playbook.data.handle);
  return playbook.data.affiliation
    ? `${playbook.data.author} (${handle}), ${playbook.data.affiliation}`
    : `${playbook.data.author} (${handle})`;
}

export function inspiredByLine(playbook: Playbook) {
  return `Inspired by ${creditLine(playbook)}`;
}

export function formatPlaybookDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function profileUrl(handle: string) {
  return `https://x.com/${handle.replace(/^@/, '')}`;
}
