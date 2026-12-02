import { site, type Entry, type Room } from './site';

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    email: site.email,
    description: site.description,
    logo: `${site.url}/favicon.png`,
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
    creativeWorkStatus: 'Draft',
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    articleSection: entry.type,
  };
}

export function podcastSeriesNode() {
  return {
    '@type': 'PodcastSeries',
    '@id': `${site.url}/podcast#series`,
    name: 'AI Enabled Marketers',
    url: `${site.url}/podcast`,
    description:
      'Draft series page for AI Enabled Marketers. Episodes on this preview are placeholders.',
    webFeed: `${site.url}/rss.xml`,
    creator: { '@id': `${site.url}/#organization` },
    creativeWorkStatus: 'Draft',
  };
}
