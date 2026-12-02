export const site = {
  name: 'Marketers in the Arena',
  url: 'https://marketersarena.com',
  description:
    'A curated room where CMOs and operators give real feedback — and the work actually gets done.',
  email: 'stef@growwithguava.com',
  producer: 'Grow With Guava',
  x: {
    handle: '@GuavaGlobal',
    url: 'https://x.com/GuavaGlobal',
  },
  linkedinTodo:
    'TODO: LinkedIn URL for the Grow With Guava company page is not in this repository.',
} as const;

export type AgendaRow = {
  time: string;
  track?: string;
  title: string;
  detail?: string;
};

export type Person = {
  name: string;
  role: string;
  bio?: string;
  href?: string;
  hrefLabel?: string;
  image?: string;
  imageAlt?: string;
};

export type Quote = {
  text: string;
  by: string;
};

export type Fact = {
  label: string;
  value: string;
  href?: string;
};

export type Room = {
  slug: string;
  city: string;
  yearLabel: string;
  dateLabel: string;
  status: string;
  summary: string;
  startDate?: string;
  endDate?: string;
  locationName?: string;
  locationAddress?: string;
  facts: Fact[];
  todos: string[];
  agenda?: AgendaRow[];
  agendaNote?: string;
  people?: Person[];
  peopleNote?: string;
  quotes?: Quote[];
  more?: { title: string; paragraphs: string[] }[];
  sideNote?: { title: string; paragraphs: string[] };
  venueImage?: { src: string; alt: string };
};

export const rooms: Room[] = [
  {
    slug: 'buenos-aires-2024',
    city: 'Buenos Aires',
    yearLabel: '2024',
    dateLabel: '2024',
    status: 'Report coming',
    startDate: '2024',
    summary:
      'The case studies page calls this the inaugural edition. It launched in Buenos Aires and brought together LATAM crypto and fintech marketers. The impact report is marked coming.',
    locationName: 'Buenos Aires',
    facts: [
      { label: 'Edition', value: 'Inaugural edition, listed as Argentina 2024' },
      { label: 'Report', value: 'Marked “Coming” on the case studies page' },
    ],
    todos: [
      'TODO: month, day, venue, and attendance are not in this repository.',
      'TODO: photo locations are not in this repository.',
    ],
    sideNote: {
      title: 'What this page does not add',
      paragraphs: [
        'The Miami page lists Buenos Aires among past editions, next to Mexico City and Seoul. No program, speaker list, or quotes for this edition are in the repository.',
      ],
    },
  },
  {
    slug: 'new-york',
    city: 'New York',
    yearLabel: 'Year not in the repository',
    dateLabel: 'Date TBA',
    status: 'Report coming',
    summary:
      'The case studies page calls this the second edition. It says the room brought together 250+ attendees in New York for GTM sessions and ecosystem networking. The date is listed as TBA and the impact report as coming soon.',
    locationName: 'New York',
    facts: [
      { label: 'Edition', value: 'Second edition, on the case studies page' },
      { label: 'Date', value: 'TBA' },
      { label: 'Attendance', value: '250+ attendees, as written on the case studies page' },
      { label: 'Report', value: 'Coming soon' },
    ],
    todos: [
      'TODO: the year, venue, and photo locations are not in this repository.',
    ],
  },
  {
    slug: 'seoul-2026',
    city: 'Seoul',
    yearLabel: '2026',
    dateLabel: '2026',
    status: 'Report coming',
    startDate: '2026',
    summary:
      'The case studies page says the Seoul edition brought Asian crypto operators and founders together for marketing talks and live roasts, and calls it a showcase of the region’s strongest builders in fintech. The impact report is marked coming.',
    locationName: 'Seoul',
    facts: [
      { label: 'Year', value: '2026, on the case studies page' },
      { label: 'Format named there', value: 'Marketing talks and live roasts' },
      { label: 'Report', value: 'Marked “Coming”' },
    ],
    todos: [
      'TODO: month, day, venue, and attendance are not in this repository.',
      'TODO: photo locations are not in this repository.',
    ],
    sideNote: {
      title: 'Side note',
      paragraphs: [
        'TODO: a dinner attendance figure for Seoul is not in this repository, so it is not stated here. This note stays a side note. The room described in the repository is the marketing talks and live roasts above.',
      ],
    },
  },
  {
    slug: 'miami-2026',
    city: 'Miami',
    yearLabel: '2026',
    dateLabel: 'May 4, 2026',
    status: 'Completed',
    startDate: '2026-05-04',
    endDate: '2026-05-04',
    summary:
      'A single-day room at The Loft in Miami Beach. The impact report says Marketers in the Arena returned to Miami for its third edition, with keynotes, panels, and live roasting sessions. Presented by Myosin × Stellar. Produced by Grow With Guava.',
    locationName: 'The Loft',
    locationAddress: '605 Lincoln Rd #420, Miami Beach, FL',
    facts: [
      { label: 'Date', value: 'May 4, 2026' },
      { label: 'Time', value: '11:00 AM — 6:00 PM' },
      {
        label: 'Venue',
        value: 'The Loft, 605 Lincoln Rd #420, Miami Beach',
        href: 'https://maps.google.com/?q=605+Lincoln+Road+420+Miami+Beach+FL',
      },
      { label: 'Presented by', value: 'Myosin × Stellar' },
      { label: 'Registration', value: 'Apply at luma.com/sfbkbfqb', href: 'https://luma.com/sfbkbfqb' },
    ],
    todos: [
      'TODO: attendance is not shown here. The impact report has a check-in figure, and this preview leaves it as a placeholder until it is confirmed.',
      'TODO: photo locations are not shown. The impact report says professional photography was captured. It does not caption where each photo was taken.',
    ],
    agendaNote: 'Program as listed on the Miami event page for May 4.',
    agenda: [
      { time: '11:00 AM', title: 'Doors open and networking lunch' },
      { time: '11:30 AM', title: 'Opening remarks', detail: 'Stellar' },
      { time: '12:00 PM', title: 'Keynote: What Is Myosin & Hivemind', detail: 'Matt Bond' },
      { time: '12:15 PM', title: 'Marketing 101', detail: 'Brandon Rodriguez' },
      { time: '12:55 PM', title: 'Virality 101', detail: 'Tori Pastore' },
      { time: '1:20 PM', title: 'Crypto Wears Prada', detail: 'Gloria Kimbwala' },
      { time: '1:45 PM', title: 'GTC (Go-To-Community) Strategy', detail: 'Dan Rodman' },
      { time: '2:25 PM', title: 'Break' },
      {
        time: '2:35 PM',
        title: 'Panel: Long Cycles, Big Deals — Inside B2B Growth',
        detail: 'Amar Ravi, Jake Salerno, Ada Vaughan. Moderator: Brandon Rodriguez',
      },
      {
        time: '3:10 PM',
        title: 'Panel: B2C — Winning Attention Without Losing the Human',
        detail: 'Mashal Waqar, Zayi Reyes, Rachel Girardin. Moderator: Valeria Salazar',
      },
      {
        time: '3:50 PM',
        title: 'The Marketing Roast: Syklo',
        detail: 'Rachael Sacks, Dan Rodman, Tori Pastore, Nick Fouriezos',
      },
      {
        time: '4:30 PM',
        title: 'The Marketing Roast: Piggy Wallet',
        detail: 'Rachael Sacks, Ramon, Nick Fouriezos, Leandro Schlottchauer',
      },
      { time: '5:00 PM', title: 'Happy hour', detail: 'Fuul.xyz' },
      { time: '6:00 PM', title: 'Close' },
    ],
    peopleNote:
      'The event page says 19 confirmed. Lindsay Poss is named on the impact report and is not in that list of 19. Both are kept, with the source named.',
    people: [
      { name: 'Matt Bond', role: 'Innovation, Myosin', bio: 'Opening keynote: What is Myosin & Hivemind. The event page calls him an award-winning creative strategist.' },
      { name: 'Nick Fouriezos', role: 'Founder and CMO, Scalable Storytelling', bio: 'Former DC correspondent. The event page says he led marketing for crypto startups with $200M+ in raises. Judge on both roasts.' },
      { name: 'Gloria Kimbwala', role: 'Lead Event Strategist, Optimism / OP Labs', bio: 'Talk: Crypto Wears Prada. The event page calls her a global ecosystem architect and lists Top 10 Women in Fintech and Technical Advisor to Black Women Blockchain Council.' },
      { name: 'Tori Pastore', role: 'Founder, Soup', bio: 'Talk: Virality 101. The event page describes Soup as an experiential social lab. Judge on the Syklo roast.' },
      { name: 'Amar Ravi', role: 'Product marketing lead, Meta Platforms', bio: 'B2B panel. The event page says he leads product marketing for ads on WhatsApp, with 8+ years at Meta across enterprise and SMB.' },
      { name: 'Zayi Reyes', role: 'Head of Customer Marketing, Chainlink Labs', bio: 'B2C panel. The event page says 8+ years in blockchain connecting Chainlink’s product, community, and brand.' },
      { name: 'Dan Rodman', role: 'CEO, Co/Unity', bio: 'Talk: GTC strategy. Judge on the Syklo roast. The event page describes him as a former pro soccer player and engineer, pioneering community systems for EigenLayer, Gnosis, and more.' },
      { name: 'Brandon Rodriguez', role: 'Head of Growth, Etherfuse', bio: 'Talk: Marketing 101. Moderator of the B2B panel. The event page says he is building rails for Mexican peso stablecoins and LATAM fintech infrastructure.' },
      { name: 'Rachael Sacks', role: 'Head of Marketing, Stratosphere', bio: 'Judge on both roasts. The event page lists former Founding CMO at Cue Market, and former Hype and Magna.' },
      { name: 'Valeria Salazar', role: 'CMO, Wonderland', bio: 'Moderator of the B2C panel. The event page lists former Etherealize and Optimism.' },
      { name: 'Jake Salerno', role: 'VP of GTM, 0G Labs', bio: 'B2B panel. The event page says he led GTM securing 350+ integrations, and was formerly at Chainlink Labs.' },
      { name: 'Mashal Waqar', role: 'CMO, Octant / Golem Foundation', bio: 'B2C panel. The event page says she co-authored State of Web3 Grants 2023–24, and lists Forbes Middle East 30 Under 30 and 2× TEDx speaker.' },
      { name: 'Sofia', role: 'Co-founder and CEO, Piggy Wallet', bio: 'The event page says Piggy Wallet is a global family finance OS on stablecoin rails, and lists START Fellow and Draper University alum.' },
      { name: 'Rachel Girardin', role: 'Head of Events, Exodus', bio: 'B2C panel. The event page says she leads events and activations that turn real-world engagement into user growth.' },
      { name: 'Ramon', role: 'Product and marketing manager, GAIB', bio: 'Judge on the Piggy Wallet roast. The event page says 7+ years in web3 and fintech across GTM, storytelling, and products.' },
      { name: 'Leandro Schlottchauer', role: 'Co-founder and CEO, Fuul', bio: 'Judge on the Piggy Wallet roast. The event page says he is a 3× founder, co-founded Trocafone and BullMetrix, and holds an MBA from MIT 2022. Happy hour is listed with Fuul.xyz.' },
      { name: 'Elizabeth McFaul', role: 'Ecosystem Marketing Lead, Solana Foundation', bio: 'The event page says she leads ecosystem-wide marketing campaigns at Solana Foundation.' },
      { name: 'Jorge Ruiz', role: 'CEO, Syklo', bio: 'The Syklo roast is on the program. The event page says he is a senior engineer and entrepreneur (15+ years), co-founded Airtm, and built the Heurist.ai agent framework.' },
      { name: 'Ada Vaughan', role: 'Head of DeFi, Stellar Development Foundation', bio: 'B2B panel. The event page says she is a 3× startup founder, grew DeFi and PayFi on Stellar, and lists former roles at Code4, Conduit, and BRD. MBA Georgetown.' },
      { name: 'Lindsay Poss', role: 'Delphi Digital, listed on the impact report', bio: 'Named on the impact report as a talk. She is not in the event page’s list of 19 confirmed speakers. The program page says “Market Strategy & Positioning” and “Available Soon.”' },
    ],
    quotes: [
      { text: 'The best companies are built in rooms like this.', by: 'Line on the Miami event page. Not attributed to a person.' },
      { text: 'First stop in Miami for Consensus week with the team', by: '@StellarEmir, May 4, on the impact report' },
      { text: 'Focusing on human storytelling in the age of AI marketing', by: '@StellarEmir, May 5, on the impact report' },
      { text: 'Sharing our GTM/growth strategy and connecting with talented marketers', by: '@piggywallet_app, May 5, on the impact report' },
      { text: 'Highlight of Consensus week — focused, high-quality marketing event', by: '@CaBsCrypto, May 5, on the impact report' },
      { text: 'CMO of @OctantApp speaking on funding rounds and growth strategy', by: '@myosin_xyz, May 6, on the impact report' },
      { text: 'Connecting with talented marketers and CMOs in the ecosystem', by: '@NFTMami (organizer), pre-event, on the impact report' },
    ],
    more: [
      {
        title: 'The room, as the event page describes it',
        paragraphs: [
          'A curated room where CMOs and operators give real feedback, and the work actually gets done. The page lists live marketing roasts, founder playbooks, real feedback, and a high-signal room.',
          'The Loft is described as a full-floor loft on the 4th floor of Lincoln Road, with natural light, exposed concrete ceilings, original artwork, and a kitchen and dining setup. The page says it is a place to discuss ideas, learn, cowork, and collaborate.',
          'The roast is described as presenting a GTM, brand, or growth strategy for live critique. The page says people walk away with CMO-level feedback, a hard truth, access to CMOs in crypto, and connections that move.',
          'Stellar Passport is mentioned as an on-chain credential for exclusive perks. The page says to claim it before May 4.',
        ],
      },
      {
        title: 'Impact report notes, without attendance or photo locations',
        paragraphs: [
          'The impact report lists 514 RSVPs, 519 emails collected via form and Luma, 408 unique companies, and 19 speakers. It lists an overall rating of 5.0/5 and a workshop rating of 5.0. It says two recap videos were produced, one for Stellar ecosystem distribution and one for Myosin, and that 100+ professional photos were captured.',
          'Audience profile on that report, from Luma form responses: Founder / CEO 31.1%, CMO / VP Marketing 8.4%, Growth / GTM Lead 6.7%, other roles 53.9%.',
          'Stellar awareness on that report: 18 attendees had heard of Stellar but had not explored it, 17 understood Stellar but had not built, and 19 were already in the Stellar ecosystem. It also lists 22 participants in Stellar Passport challenges and 47 challenge completions.',
          'Feedback themes on that report: teams being roasted were happy to participate, and the Stellar ecosystem was described as family-like and welcoming. Attendees reported ideas validated. There was a stated demand for more marketing-focused events in crypto and fintech.',
          'Companies named on the report include Stellar Development Foundation, Myosin, Stratosphere, Certora, Peanut Trade, Piggy Wallet, 1inch, Scalable Storytelling, Syklo, Optimism, Chainlink, Meta, Etherfuse, Delphi Digital, Solana Foundation, Exodus, 0G Labs, Wonderland, and Soup, plus 389 more.',
          'Post-event introductions were still to be documented. Contact on that page: stef@growwithguava.com.',
        ],
      },
    ],
  },
  {
    slug: 'cdmx-2026',
    city: 'Mexico City',
    yearLabel: '2026',
    dateLabel: 'June 17, 2026',
    status: 'Completed',
    startDate: '2026-06-17',
    endDate: '2026-06-17',
    summary:
      'An application-gated day in Mexico City, the day after Stablecoin Conference LATAM. The event page describes an intimate gathering for founders, marketers, ecosystem builders, and growth operators in crypto, fintech, and emerging technology. Hosted by Stellar × Myosin. Produced by Grow With Guava.',
    locationName: 'Universidad de la Libertad',
    locationAddress: 'Av. Constituyentes 1100, Lomas Altas, Miguel Hidalgo, 11950 Ciudad de México',
    venueImage: {
      src: '/media/venue/universidad-de-la-libertad.jpg',
      alt: 'Photograph used on the CDMX event page for Universidad de la Libertad. The file in the repository is not captioned with a more specific location.',
    },
    facts: [
      { label: 'Date', value: 'June 17, 2026' },
      { label: 'Timing note', value: 'After Stablecoin Conference LATAM. The page calls it the day after the main stage.' },
      {
        label: 'Venue',
        value: 'Startup Accelerator Hub, Universidad de la Libertad. Av. Constituyentes 1100, Lomas Altas, Miguel Hidalgo, 11950 Ciudad de México.',
        href: 'https://maps.google.com/?q=Av.+Constituyentes+1100,+Lomas+Altas,+Miguel+Hidalgo,+11950+Ciudad+de+México,+CDMX',
      },
      { label: 'Hosts', value: 'Stellar × Myosin' },
      { label: 'Co-hosted with', value: 'Catalaxia × Anagrama Labs, and Universidad de la Libertad' },
      { label: 'Curation and media', value: 'Espacio' },
      { label: 'Access', value: 'Free, and application-gated. Spots are described as limited and curated.' },
      { label: 'Languages', value: 'The page is bilingual, Spanish and English.' },
      { label: 'Registration', value: 'Luma event evt-QCtdTFSFmJA7EKc', href: 'https://luma.com/event/evt-QCtdTFSFmJA7EKc' },
    ],
    todos: [
      'TODO: attendance is not shown. The media kit and the impact report disagree, so this preview leaves the figure blank.',
      'TODO: photo locations are not shown. The venue photograph is the one already on the CDMX page. The repository does not caption a room or spot inside the building.',
    ],
    agendaNote:
      'Agenda from the CDMX event page, in the English labels stored with the page. Session titles that were written in Spanish are kept in Spanish.',
    agenda: [
      { time: '10:00', track: 'Rio / Networking Area', title: 'Guest arrival / registration', detail: 'Welcome coffee and snacks. This block continues to 10:30.' },
      { time: '10:30', track: 'Ideation', title: 'Workshop: Marketing Survival Manual', detail: 'Acid, Acid Labs. 40 min.' },
      { time: '11:00', track: 'Main stage', title: 'Jorge Díaz Cuervo', detail: 'Welcome remarks. Rector, Universidad de la Libertad.' },
      { time: '11:05', track: 'Main stage', title: 'Roberto Salinas León', detail: 'Welcome remarks. Director of International Relations at Universidad de la Libertad and Director of Catalaxia.' },
      { time: '11:10', track: 'Main stage', title: 'Stellar × Myosin: Supporting Founder’s GTM', detail: 'Alexis Downey, Marketing Strategy at Stellar, and Estefania Ochoa, GTM LATAM at Guava.' },
      { time: '11:30', track: 'Main stage', title: 'Marketing 101', detail: 'Brandon Rodriguez, VP of Growth at Etherfuse.' },
      { time: '11:30', track: 'Ideation', title: 'Workshop: Building Brands Through Content, the playbook.', detail: 'Mariana Pedroza, Industrias Pedroza. 40 min.' },
      { time: '12:25', track: 'Main stage', title: 'Fireside: Cómo se transformó el marketing en Fintech y blockchain en la era de AI', detail: 'Jorge Oseguera, Head of Marketing and Growth at Binance Mexico.' },
      { time: '13:00', track: 'Main stage', title: 'Fireside: Cómo las nuevas fintech están usando AI y Blockchain para crecer', detail: 'Carlos Cota, Product Manager at Tala, as written on the agenda. The speaker card says Head of Product.' },
      { time: '13:35', title: 'Lunch' },
      { time: '14:10', track: 'Rio / Networking Area', title: 'Networking and canapes' },
      { time: '14:10', track: 'Main stage', title: 'Creating Intelligent LLMs for Marketers', detail: 'Mitch Ozmun, Product Manager at Myosin.' },
      { time: '14:10', track: 'Ideation', title: 'Workshop: AI Workflows for Startups', detail: 'Wendy López, ByTheLab. 40 min.' },
      { time: '15:05', track: 'Main stage', title: 'Shark Tank: Piggy Wallet', detail: 'Sofia Vasquez, CEO at Piggy Wallet. Sharks: Wendy López, Founder at InTheLab, and Alexis Downey, Marketing Strategy at Stellar. The speaker card lists Wendy at ByTheLab.' },
      { time: '15:40', title: 'Closing remarks' },
    ],
    peopleNote: 'Names and roles are from the CDMX speaker cards. The page heading says 14 confirmed. Fifteen people are named on the cards.',
    people: [
      { name: 'Jorge Díaz Cuervo', role: 'Rector, Universidad de la Libertad', image: '/media/speakers/jorge-diaz-cuervo.jpg', imageAlt: 'Jorge Díaz Cuervo' },
      { name: 'Roberto Salinas León', role: 'Director of International Relations, Universidad de la Libertad, and Director of Catalaxia', image: '/media/speakers/roberto-salinas-leon.jpg', imageAlt: 'Roberto Salinas León' },
      { name: 'Acid', role: 'Latam Social Media Lead, Base', href: 'https://x.com/acidlazzer', hrefLabel: '@acidlazzer' },
      { name: 'Wendy López', role: 'Founder, ByTheLab', href: 'https://www.linkedin.com/in/wendy-lopez-n/', hrefLabel: 'LinkedIn' },
      { name: 'Mariana Pedroza', role: 'Creative Director, Industrias Pedroza', href: 'https://x.com/marianpedeoza', hrefLabel: '@marianpedeoza', image: '/media/speakers/marian-pedroza.jpg', imageAlt: 'Mariana Pedroza' },
      { name: 'Sofia', role: 'Co-founder and CEO, Piggy Wallet', href: 'https://x.com/PiggySofi', hrefLabel: '@PiggySofi', image: '/media/speakers/sofia-vasquez.jpg', imageAlt: 'Sofia' },
      { name: 'Carlos Cota', role: 'Head of Product, Tala, on the speaker card', href: 'https://www.linkedin.com/in/carlosacota/', hrefLabel: 'LinkedIn' },
      { name: 'Luis Andres Enriquez', role: 'General Partner, Nazca', href: 'https://www.linkedin.com/in/luis-andr%C3%A9s-enriquez-arias/', hrefLabel: 'LinkedIn' },
      { name: 'Estefania Ochoa', role: 'LATAM GTM Lead, Myosin, on the speaker card', href: 'https://x.com/nftmami', hrefLabel: '@nftmami', image: '/media/speakers/estefania-ochoa.jpg', imageAlt: 'Estefania Ochoa' },
      { name: 'Alexis Downey', role: 'Marketing Strategy, Stellar Development Foundation', href: 'https://linkedin.com/in/alexisdowney', hrefLabel: 'LinkedIn', image: '/media/speakers/alexis-downey.jpg', imageAlt: 'Alexis Downey' },
      { name: 'Lalo Garcia', role: 'Co-founder, Espacio and Bando', image: '/media/speakers/lalo-garcia.jpg', imageAlt: 'Lalo Garcia' },
      { name: 'Brandon Rodriguez', role: 'VP of Growth, Etherfuse' },
      { name: 'Mitch Ozmun', role: 'Product Manager, Myosin', href: 'https://x.com/divinecomedian', hrefLabel: '@divinecomedian', image: '/media/speakers/mitch-ozmun.jpg', imageAlt: 'Mitch Ozmun' },
      { name: 'Diego Villafuerte', role: 'New Products, Félix', href: 'https://x.com/Felixpago', hrefLabel: '@Felixpago', image: '/media/speakers/diego-villafuerte.jpg', imageAlt: 'Diego Villafuerte' },
      { name: 'Jorge Oseguera', role: 'Head of Marketing and Growth, Binance Mexico', href: 'https://www.linkedin.com/in/jorgeoseguera/', hrefLabel: 'LinkedIn', image: '/media/speakers/jorge-oseguera.jpg', imageAlt: 'Jorge Oseguera' },
    ],
    more: [
      {
        title: 'Who the page says it is for',
        paragraphs: [
          'Founders, marketers, creatives, and builders. The page lists five reasons to attend: build smarter growth systems, learn AI workflows that ship, meet Mexico’s GTM operators, turn attention into adoption, and sharpen your brand strategy.',
          'Food on the FAQ: builders breakfast, lunch, and a closing cocktail are included. Parking is listed as available at the university. Some moments were planned as off-record, to be indicated at the time. Photo and video coverage was planned.',
          'Contact on the page: stef@growwithguava.com.',
        ],
      },
      {
        title: 'Partners named on the event page',
        paragraphs: [
          'Event hosts: Stellar Development Foundation and Myosin, described as co-hosting the series across multiple cities.',
          'Co-host and venue: Catalaxia × Anagrama Labs, the Startup Accelerator Hub at Universidad de la Libertad.',
          'Curation and media: Espacio, described as a curation and media platform documenting the event.',
          'The impact report also names Espacio Cripto, BAF, and Universidad de la Libertad as partners, and Catalaxia Labs / Grupo Salinas as a co-host.',
        ],
      },
      {
        title: 'Impact report notes, without attendance or photo locations',
        paragraphs: [
          'The report calls the day an experiment with a local university, a media team, and a venture studio. It says the strongest signal was density rather than scale, and that the main friction points were show rate and timeliness in planning.',
          'Figures on that report that are not check-in attendance: 279 approved applications, 150+ companies registered, 195 flagged with active interest in Stellar, 39 already building on Stellar, and 47 who wanted to learn more. It says 14 speakers. The event page names 15 people.',
          'It says 13 of 18 post-event responses gave the event 5/5, and lists an overall rating of 4.8/5.',
          'Audience mix on that report: Founder / CEO 38%, Growth / GTM 13%, Partnerships / BD 8%, Developer / Engineer 8%, CMO / VP Marketing 6%, Community / Ecosystem 6%, Creator / Media 6%, Investor 5%, other 10%.',
          'Companies named include Stellar Development Foundation, Myosin, Bitso, Mercado Pago, BANAMEX, Bradesco México, Profuturo, CNBV, BitGo, Etherfuse, Nirium, Quantoz, Tala, Cobre, Pods Finance, Moni, Accesly, CriptoUNAM, Espacio Cripto, Anagrama Labs, Grupo Salinas, BAF, and Universidad de la Libertad, plus 120 more.',
          'The report says a prioritized warm-intro list was prepared for the Stellar Development Foundation. The full list is not repeated on this page. The report says to contact stef@growwithguava.com.',
          'A content hack, Entra a la Arena, offered $500 USD across two tracks: an X hot take and a LinkedIn playbook. Winners were listed as pending, to be announced via @myosin_xyz, with prizes in USDC.',
          'The Stellar House Mexico retrospective, a different event on April 20–22, 2026, points to this room as the next step on June 17, 2026.',
        ],
      },
    ],
  },
  {
    slug: 'lisbon-2026',
    city: 'Lisbon',
    yearLabel: '2026',
    dateLabel: 'October 2026',
    status: 'Coming soon',
    startDate: '2026-10',
    summary:
      'The home page lists Lisbon as edition 04, October 2026, coming soon. No venue, program, or host note for this edition is in the repository.',
    locationName: 'Lisbon',
    facts: [
      { label: 'When', value: 'October 2026' },
      { label: 'Status on the current home page', value: 'Coming soon' },
    ],
    todos: [
      'TODO: the day, venue, producer credit, and attendance are not in this repository.',
      'TODO: photo locations are not in this repository.',
    ],
  },
];

export type Entry = {
  slug: string;
  title: string;
  section: 'playbook' | 'blog' | 'podcast';
  type: string;
  summary: string;
};

export const playbooks: Entry[] = [
  {
    slug: 'draft-playbook',
    title: 'Draft playbook',
    section: 'playbook',
    type: 'Playbook',
    summary: 'Placeholder. A real playbook is not in this repository yet.',
  },
];

export const posts: Entry[] = [
  {
    slug: 'draft-room-note',
    title: 'Draft room note',
    section: 'blog',
    type: 'Room Notes',
    summary: 'Placeholder for a Room Note. No published note is in this repository yet.',
  },
  {
    slug: 'draft-roast-breakdown',
    title: 'Draft roast breakdown',
    section: 'blog',
    type: 'Roast Breakdowns',
    summary: 'Placeholder for a Roast Breakdown. No published breakdown is in this repository yet.',
  },
  {
    slug: 'draft-episode-playbook',
    title: 'Draft episode playbook',
    section: 'blog',
    type: 'Episode Playbooks',
    summary: 'Placeholder for an Episode Playbook. No published playbook is in this repository yet.',
  },
  {
    slug: 'draft-local-market-guide',
    title: 'Draft local market guide',
    section: 'blog',
    type: 'Local Market Guides',
    summary: 'Placeholder for a Local Market Guide. No published guide is in this repository yet.',
  },
];

export const episodes: Entry[] = [
  {
    slug: 'draft-episode',
    title: 'Draft episode',
    section: 'podcast',
    type: 'AI Enabled Marketers',
    summary: 'Placeholder episode. No interview, audio, or transcript is in this repository yet.',
  },
];

export function roomBySlug(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export function entryBySlug(collection: Entry[], slug: string) {
  return collection.find((entry) => entry.slug === slug);
}
