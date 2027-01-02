import type { BlogPost } from './blog';
import { inspiredByLine, type Playbook } from './playbooks';
import { site, type Entry, type Room } from './site';

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    email: site.email,
    description: site.description,
    logo: `${site.url}/icon-512.png`,
    sameAs: [site.x.url],
  };
}

export function eventNode(room: Room) {
  if (!room.startDate) return null;
  return {
    '@type': 'Event',
    '@id': `${site.url}/rooms/${room.slug}#event`,
    name: `${site.name} — ${room.city}`,
    description: room.summary,
    startDate: room.startDate,
    endDate: room.endDate ?? room.startDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    url: `${site.url}/rooms/${room.slug}`,
    organizer: { '@id': `${site.url}/#organization` },
    location: room.locationName
      ? {
          '@type': 'Place',
          name: room.locationName,
          address: room.locationAddress,
        }
      : undefined,
  };
}

export function articleNode(entry: Entry, path: string) {
  return {
    '@type': 'Article',
    headline: entry.title,
    description: entry.summary,
    url: `${site.url}${path}`,
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    articleSection: entry.type,
  };
}

export function playbookNode(playbook: Playbook, path: string) {
  return {
    '@type': 'Article',
    headline: playbook.data.title,
    description: playbook.data.summary,
    url: `${site.url}${path}`,
    datePublished: playbook.data.date,
    author: {
      '@type': 'Person',
      name: playbook.data.author,
      url: `https://x.com/${playbook.data.handle.replace(/^@/, '')}`,
    },
    publisher: { '@id': `${site.url}/#organization` },
    isBasedOn: playbook.data.sourceUrl,
    creditText: inspiredByLine(playbook),
    articleSection: 'Playbooks',
  };
}

export function blogNode(post: BlogPost, path: string) {
  return {
    '@type': 'Article',
    headline: post.data.title,
    description: post.data.summary,
    url: `${site.url}${path}`,
    datePublished: post.data.date,
    author: {
      '@type': 'Organization',
      name: post.data.author,
    },
    publisher: { '@id': `${site.url}/#organization` },
    articleSection: 'Blog',
  };
}

export function podcastSeriesNode() {
  return {
    '@type': 'PodcastSeries',
    '@id': `${site.url}/podcast#series`,
    name: 'AI Enabled Marketers',
    url: `${site.url}/podcast`,
    description: 'AI Enabled Marketers. Episodes from the series are on the way.',
    webFeed: `${site.url}/rss.xml`,
    creator: { '@id': `${site.url}/#organization` },
  };
}
