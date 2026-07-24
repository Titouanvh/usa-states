'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const STATE_COLORS: Record<string, string> = {
  TX: 'bg-blue-600', FL: 'bg-orange-500', TN: 'bg-red-600',
  CA: 'bg-yellow-500', NY: 'bg-blue-500',
  AK: 'bg-sky-700', AL: 'bg-red-700', AR: 'bg-green-700',
  AZ: 'bg-amber-600', CO: 'bg-red-500', CT: 'bg-blue-700',
  DE: 'bg-blue-400', GA: 'bg-red-600', HI: 'bg-green-500',
  IA: 'bg-blue-600', ID: 'bg-green-600', IL: 'bg-blue-500',
  IN: 'bg-amber-500', KS: 'bg-blue-400', KY: 'bg-blue-600',
  LA: 'bg-yellow-600', MA: 'bg-blue-700', MD: 'bg-red-500',
  ME: 'bg-blue-500', MI: 'bg-blue-600', MN: 'bg-blue-500',
  MO: 'bg-blue-600', MS: 'bg-red-600', MT: 'bg-blue-400',
  NC: 'bg-blue-600', ND: 'bg-green-500', NE: 'bg-red-500',
  NH: 'bg-purple-600', NJ: 'bg-yellow-500', NM: 'bg-yellow-500',
  NV: 'bg-blue-600', OH: 'bg-red-500', OK: 'bg-green-500',
  OR: 'bg-blue-500', PA: 'bg-blue-600', RI: 'bg-blue-500',
  SC: 'bg-blue-600', SD: 'bg-blue-500', UT: 'bg-red-500',
  VA: 'bg-blue-500', VT: 'bg-green-600', WA: 'bg-green-500',
  WI: 'bg-blue-600', WV: 'bg-blue-500', WY: 'bg-red-500',
};

const STATE_CDN_NAMES: Record<string, string> = {
  AL: 'alabama', AK: 'alaska', AZ: 'arizona', AR: 'arkansas',
  CA: 'california', CO: 'colorado', CT: 'connecticut', DE: 'delaware',
  FL: 'florida', GA: 'georgia', HI: 'hawaii', ID: 'idaho',
  IL: 'illinois', IN: 'indiana', IA: 'iowa', KS: 'kansas',
  KY: 'kentucky', LA: 'louisiana', ME: 'maine', MD: 'maryland',
  MA: 'massachusetts', MI: 'michigan', MN: 'minnesota', MS: 'mississippi',
  MO: 'missouri', MT: 'montana', NE: 'nebraska', NV: 'nevada',
  NH: 'new-hampshire', NJ: 'new-jersey', NM: 'new-mexico', NY: 'new-york',
  NC: 'north-carolina', ND: 'north-dakota', OH: 'ohio', OK: 'oklahoma',
  OR: 'oregon', PA: 'pennsylvania', RI: 'rhode-island', SC: 'south-carolina',
  SD: 'south-dakota', TN: 'tennessee', TX: 'texas', UT: 'utah',
  VT: 'vermont', VA: 'virginia', WA: 'washington', WV: 'west-virginia',
  WI: 'wisconsin', WY: 'wyoming',
};

const DEFAULT_COLOR = 'bg-slate-600';

interface StateFlagProps {
  stateId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-7 h-5 text-[7px]',
  md: 'w-10 h-7 text-xs',
  lg: 'w-16 h-12 text-xs',
};

export function StateFlag({ stateId, size = 'md', className }: StateFlagProps) {
  const [imgError, setImgError] = useState(false);
  const color = STATE_COLORS[stateId] || DEFAULT_COLOR;
  const cdnName = STATE_CDN_NAMES[stateId];

  if (!imgError && cdnName) {
    return (
      <img
        src={`https://cdn.countryflags.com/thumbs/${cdnName}/flag-400.png`}
        alt={stateId}
        className={cn('rounded object-cover shrink-0', sizeClasses[size], className)}
        onError={() => setImgError(true)}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded font-bold text-white/90 shrink-0',
        color,
        sizeClasses[size],
        className,
      )}
      title={stateId}
    >
      {stateId}
    </div>
  );
}
