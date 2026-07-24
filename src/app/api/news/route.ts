import { NextRequest, NextResponse } from 'next/server';

interface NewsItem {
  title: string;
  source: string;
  state: string;
}

function extractRssItems(xml: string): { title: string; source: string }[] {
  const items: { title: string; source: string }[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[1];
    const titleMatch = /<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/i.exec(itemXml);
    const sourceMatch = /<source[^>]*>(.*?)<\/source>/i.exec(itemXml);
    const title = (titleMatch?.[1] || titleMatch?.[2] || '').replace(/&amp;/g, '&').trim();
    const source = (sourceMatch?.[1] || '').trim();
    if (title && !title.includes('Web search results')) {
      items.push({ title, source });
    }
  }
  return items;
}

const STATE_NAMES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
  CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
  KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri',
  MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey',
  NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio',
  OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
};

const NON_US_SOURCES = [
  'bbc', 'al jazeera', 'rt.com', 'the guardian', 'the telegraph',
  'sky news', 'the times of india', 'france24', 'dw.com',
  'le monde', 'le figaro', 'spiegel', 'the sun', 'daily mail',
];

async function fetchStateNews(code: string): Promise<NewsItem[]> {
  const name = STATE_NAMES[code];
  if (!name) return [];

  const queries = [
    `${name}`,
    `${name} news`,
  ];
  const q = encodeURIComponent(queries[Math.floor(Math.random() * queries.length)]);

  const url = `https://news.google.com/rss/search?q=${q}&hl=en-US&gl=US&ceid=US:en&tbs=qdr:d`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = extractRssItems(xml);

    return items.slice(0, 2).map(item => ({ ...item, state: code }));
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const stateParam = request.nextUrl.searchParams.get('states') || 'CA,TX,NY,FL,IL';
  const stateCodes = [...new Set(stateParam.split(','))].slice(0, 6);

  const results = await Promise.allSettled(
    stateCodes.map(code => fetchStateNews(code))
  );

  const allNews: NewsItem[] = [];
  for (const r of results) {
    if (r.status === 'fulfilled') allNews.push(...r.value);
  }

  // block known non-US sources (gl=US already biases US)
  const filtered = allNews.filter(item =>
    !item.source || !NON_US_SOURCES.some(s => item.source.toLowerCase().includes(s))
  );

  // shuffle so order doesn't bias display
  for (let i = filtered.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
  }

  return NextResponse.json(filtered);
}
