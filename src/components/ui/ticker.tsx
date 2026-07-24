'use client';

interface NewsItem {
  title: string;
  state: string;
}

// Bandeau statique (GitHub Pages = site 100% statique, pas d'API serveur).
const STATIC_NEWS: NewsItem[] = [
  { state: 'EXPATMAP', title: 'Comparateur des 50 États des USA — fiscalité, ingénierie, coût de la vie' },
  { state: 'BLS', title: 'Données salariales OEWS 2024' },
  { state: 'TAX', title: 'Barèmes d’impôt par État — Tax Foundation' },
  { state: 'PEW', title: 'Libertés & réglementation — Pew Research' },
  { state: 'EIA', title: 'Énergie & climat — EIA' },
];

export function Ticker() {
  return (
    <div className="h-7 border-b border-[#1a1a1a] bg-[#080808] overflow-hidden relative shadow-[inset_0_-1px_0_rgba(255,255,255,0.03)]">
      <div className="absolute inset-0 flex items-center overflow-hidden">
        <div className="whitespace-nowrap animate-[ticker_240s_linear_infinite] text-xs font-mono leading-7 select-none">
          <span className="text-[#2979ff] font-bold mx-2">BREAKING</span>
          <span className="mx-1 text-[#333]">│</span>
          {[...STATIC_NEWS, ...STATIC_NEWS].map((item, i) => (
            <span key={i}>
              <span className="text-[#2979ff] font-bold">{item.state}</span>
              <span className="text-[#ccc] mx-1">{item.title}</span>
              <span className="mx-3 text-[#333]">│</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
