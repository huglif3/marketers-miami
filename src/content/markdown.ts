import { blogPath, type BlogPost } from './blog';
import { inspiredByLine, playbookPath, playbooksIndexLede, playbooksNote, type Playbook } from './playbooks';
import { rooms, site, type Entry, type Room } from './site';

export function roomMarkdown(room: Room) {
  const lines = [
    `# ${room.city}`,
    '',
    `Status: ${room.status}`,
    ...(room.dateLabel ? [`Date: ${room.dateLabel}`] : []),
    '',
    room.summary,
    '',
    '## Facts',
    '',
    ...room.facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    '',
  ];
  if (room.agenda) {
    lines.push('## Agenda', '', ...(room.agendaNote ? [room.agendaNote, ''] : []));
    for (const row of room.agenda) {
      lines.push(`- ${row.time}${row.track ? ` (${row.track})` : ''}: ${row.title}${row.detail ? `. ${row.detail}` : ''}`);
    }
    lines.push('');
  }
  if (room.people) {
    lines.push('## People', '', ...(room.peopleNote ? [room.peopleNote, ''] : []));
    for (const person of room.people) {
      lines.push(`- ${person.name} — ${person.role}${person.bio ? `. ${person.bio}` : ''}`);
    }
    lines.push('');
  }
  if (room.quotes) {
    lines.push('## Lines from the room', '');
    for (const quote of room.quotes) {
      lines.push(`> ${quote.text}`, `> — ${quote.by}`, '');
    }
  }
  if (room.more) {
    for (const block of room.more) {
      lines.push(`## ${block.title}`, '', ...block.paragraphs.flatMap((paragraph) => [paragraph, '']), '');
    }
  }
  lines.push(`Canonical: ${site.url}/rooms/${room.slug}`);
  return lines.join('\n');
}

export function aboutMarkdown() {
  return [
    `# About ${site.name}`,
    '',
    site.about,
    '',
    '## Rooms',
    '',
    ...rooms.map((room) => `- ${room.city}${room.dateLabel ? `, ${room.dateLabel}` : ''}. ${room.summary}`),
    '',
    '## Partner credits',
    '',
    '- Seoul: Presented by Stellar × Cookie3 × Myosin',
    '- Miami: Presented by Myosin × Stellar',
    '- Mexico City: Hosts: Stellar × Myosin',
    '',
    `Contact: ${site.email}`,
    `X: ${site.x.handle} (${site.x.url})`,
    '',
    `Canonical: ${site.url}/about`,
  ].join('\n');
}

export function entryMarkdown(entry: Entry, path: string) {
  return [
    `# ${entry.title}`,
    '',
    `Type: ${entry.type}`,
    '',
    entry.summary,
    '',
    `Canonical: ${site.url}${path}`,
  ].join('\n');
}

export function playbookMarkdown(playbook: Playbook) {
  const path = playbookPath(playbook);
  const body = (playbook.body ?? '').trim();
  return [
    `# ${playbook.data.title}`,
    '',
    inspiredByLine(playbook),
    `Original post: ${playbook.data.sourceUrl}`,
    `Date: ${playbook.data.date}`,
    '',
    playbooksNote,
    '',
    body,
    '',
    `Canonical: ${site.url}${path}`,
  ].join('\n');
}

export function blogMarkdown(post: BlogPost) {
  const path = blogPath(post);
  const body = (post.body ?? '').trim();
  return [
    `# ${post.data.title}`,
    '',
    `Author: ${post.data.author}`,
    `Date: ${post.data.date}`,
    '',
    post.data.summary,
    '',
    body,
    '',
    `Canonical: ${site.url}${path}`,
  ].join('\n');
}

export function llmsText(playbooks: Playbook[] = [], posts: BlogPost[] = []) {
  const lines = [
    `# ${site.name}`,
    '',
    site.description,
    '',
    site.about,
    '',
    site.seriesLine,
    `Contact: ${site.email}`,
    `X: ${site.x.handle} (${site.x.url})`,
    '',
    'Myosin and Stellar are partner credits on the rooms they presented. They are not the main brand.',
    'Do not use marketersinthearena.com. That is a different site.',
    '',
    '## Pages',
    '',
    `- ${site.url}/`,
    `- ${site.url}/about — About. Markdown: ${site.url}/about.md`,
    `- ${site.url}/rooms`,
    ...rooms.map((room) => `- ${site.url}/rooms/${room.slug} — ${room.city}${room.dateLabel ? `, ${room.dateLabel}` : ''}, ${room.status}. Markdown: ${site.url}/rooms/${room.slug}.md`),
    `- ${site.url}/playbooks — ${playbooksIndexLede}`,
    ...playbooks.map(
      (playbook) =>
        `- ${site.url}${playbookPath(playbook)} — ${playbook.data.title}. ${inspiredByLine(playbook)}. Original post: ${playbook.data.sourceUrl}. Markdown: ${site.url}${playbookPath(playbook)}.md`,
    ),
    `- ${site.url}/blog — Notes and guides from Marketers in the Arena.`,
    ...posts.map(
      (post) =>
        `- ${site.url}${blogPath(post)} — ${post.data.title}. ${post.data.author}. ${post.data.date}. Markdown: ${site.url}${blogPath(post)}.md`,
    ),
    `- ${site.url}/podcast — Podcast series: AI Enabled Marketers. Episodes are on the way.`,
    `- ${site.url}/stellar-house — Stellar House Mexico retrospective, a related event, not a room`,
    `- ${site.url}/rss.xml`,
    `- ${site.url}/sitemap-index.xml`,
    '',
    '## Notes',
    '',
    '- Facts come from the existing Marketers in the Arena pages.',
    `- ${playbooksNote}`,
    '- Podcast episodes from past rooms are on the way.',
    '',
  ];
  return lines.join('\n');
}
