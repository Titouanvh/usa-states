import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

// Wikipedia page image for each city
async function getWikiImage(city, state) {
  const title = `${city}, ${state}`;
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=800`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'ExpatMap/1.0' }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const json = await res.json();
    const pages = json.query?.pages;
    if (!pages) return null;
    const page = Object.values(pages)[0];
    return page?.thumbnail?.source || null;
  } catch {
    return null;
  }
}

// Try alternative query "downtown [city]" or "[city] skyline"
async function getWikiImageAlt(city, state) {
  const queries = [
    `${city}`,
    `${city} skyline`,
    `Downtown ${city}`,
  ];
  for (const q of queries) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(q)}&prop=pageimages&format=json&pithumbsize=800`;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'ExpatMap/1.0' }, signal: AbortSignal.timeout(4000) });
      if (!res.ok) continue;
      const json = await res.json();
      const pages = json.query?.pages;
      if (!pages) continue;
      const page = Object.values(pages)[0];
      if (page?.thumbnail?.source) return page.thumbnail.source;
    } catch {}
  }
  return null;
}

let total = 0;
let found = 0;

for (const s of data) {
  if (!s.attractiveness) continue;
  for (const city of s.attractiveness.cities) {
    total++;
    let img = await getWikiImage(city.name, s.name);
    if (!img) img = await getWikiImageAlt(city.name, s.name);
    if (img) {
      city.imageUrl = img;
      found++;
      console.log(`  ✓ ${city.name}, ${s.id} → ${img.substring(0, 80)}`);
    } else {
      console.log(`  ✗ ${city.name}, ${s.id} → no image`);
    }
    // rate limit
    await new Promise(r => setTimeout(r, 200));
  }
}

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log(`\nDone: ${found}/${total} images found.`);
