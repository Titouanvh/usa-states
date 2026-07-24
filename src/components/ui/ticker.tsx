'use client';

import { useEffect, useState } from 'react';

interface NewsItem {
  title: string;
  source: string;
  state: string;
}

const STATE_CODES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function Ticker() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const fetchNews = async () => {
      const codes = Array.from({ length: 5 }, () => pick(STATE_CODES));
      const unique = [...new Set(codes)].slice(0, 5).join(',');
      try {
        const res = await fetch(`/api/news?states=${unique}`);
        if (res.ok) {
          const data: NewsItem[] = await res.json();
          if (data.length > 0) setNews(data);
        }
      } catch {
        // silent
      }
    };

    fetchNews();
    const interval = setInterval(fetchNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [mounted]);

  if (!mounted) return <div className="h-7 border-b border-[#1a1a1a] bg-[#080808]" />;

  if (news.length === 0) {
    return (
      <div className="h-7 border-b border-[#1a1a1a] bg-[#080808] flex items-center px-4">
        <span className="text-xs text-[#ccc] font-mono">actualités en cours de chargement...</span>
      </div>
    );
  }

  return (
    <div className="h-7 border-b border-[#1a1a1a] bg-[#080808] overflow-hidden relative shadow-[inset_0_-1px_0_rgba(255,255,255,0.03)]">
      <div className="absolute inset-0 flex items-center overflow-hidden">
        <div className="whitespace-nowrap animate-[ticker_240s_linear_infinite] text-xs font-mono leading-7 select-none">
          <span className="text-[#2979ff] font-bold mx-2">BREAKING</span>
          <span className="mx-1 text-[#333]">│</span>
          {[...news, ...news].map((item, i) => (
            <span key={i}>
              <span className="text-[#2979ff] font-bold">{item.state}</span>
              <span className="text-[#ccc] mx-1">{item.title}</span>
              {item.source && (
                <span className="text-[#ccc] text-xs">({item.source})</span>
              )}
              <span className="mx-3 text-[#333]">│</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
