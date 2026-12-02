import { episodes, playbooks, posts, rooms, site, type Entry, type Room } from './site';

export function roomMarkdown(room: Room) {
  const lines = [
    `# ${room.city}`,
    '',
    `Status: ${room.status}`,
    `Date: ${room.dateLabel}`,
    '',
    room.summary,
    '',
    '## Facts',
    '',
    ...room.facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    '',
  ];
  if (room.todos.length) {
    lines.push('## TODO', '', ...room.todos.map((item) => `- ${item}`), '');
  }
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
    lines.push('## Lines already on the existing pages', '');
    for (const quote of room.quotes) {
      lines.push(`> ${quote.text}`, `> — ${quote.by}`, '');
    }
  }
  if (room.more) {
    for (const block of room.more) {
      lines.push(`## ${block.title}`, '', ...block.paragraphs.flatMap((paragraph) => [paragraph, '']), '');
    }
  }
  if (room.sideNote) {
    lines.push(`## ${room.sideNote.title}`, '', ...room.sideNote.paragraphs, '');
  }
  lines.push(`Source: existing pages in the marketers-miami repository. Canonical: ${site.url}/rooms/${room.slug}`);
  return lines.join('\n');
}

export function entryMarkdown(entry: Entry, path: string) {
  return [
    `# ${entry.title}`,
    '',
    'DRAFT PLACEHOLDER. This is not a published piece.',
    '',
    `Type: ${entry.type}`,
    '',
    entry.summary,
    '',
    `Canonical: ${site.url}${path}`,
  ].join('\n');
}

export function llmsText() {
  const lines = [
    `# ${site.name}`,
    '',
    site.description,
    '',
    `Produced by ${site.producer}. Presented with Myosin and Stellar on the Miami and Mexico City pages.`,
    `Contact: ${site.email}`,
    `X: ${site.x.handle} (${site.x.url})`,
    site.linkedinTodo,
    '',
    'This file describes the preview of marketersarena.com. Draft entries are placeholders. TODO lines are gaps, not facts.',
    'Do not use marketersinthearena.com. That is a different site.',
    '',
    '## Pages',
    '',
    `- ${site.url}/`,
    `- ${site.url}/rooms`,
    ...rooms.map((room) => `- ${site.url}/rooms/${room.slug} — ${room.city}, ${room.dateLabel}, ${room.status}. Markdown: ${site.url}/rooms/${room.slug}.md`),
    `- ${site.url}/playbooks`,
    ...playbooks.map((entry) => `- ${site.url}/playbooks/${entry.slug} — DRAFT`),
    `- ${site.url}/blog`,
    ...posts.map((entry) => `- ${site.url}/blog/${entry.slug} — DRAFT ${entry.type}`),
    `- ${site.url}/podcast — Podcast series: AI Enabled Marketers`,
    ...episodes.map((entry) => `- ${site.url}/podcast/${entry.slug} — DRAFT`),
    `- ${site.url}/stellar-house — Stellar House Mexico retrospective, a related event, not a room`,
    `- ${site.url}/rss.xml`,
    `- ${site.url}/sitemap-index.xml`,
    '',
    '## Content rules used on this preview',
    '',
    '- Facts come from the existing repository pages.',
    '- Miami and Mexico City attendance, and photo locations, are TODO placeholders.',
    '- Seoul does not state a dinner attendance figure. Any dinner stays a side note.',
    '',
  ];
  return lines.join('\n');
}
