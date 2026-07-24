'use client';

import { useState } from 'react';
import type { StateData } from '@/types/state';
import { StateHeader } from '@/components/state-detail/StateHeader';
import { FiscalAnalysis } from '@/components/state-detail/FiscalAnalysis';
import { EngineeringSection } from '@/components/state-detail/EngineeringSection';
import { CostOfLiving } from '@/components/state-detail/CostOfLiving';
import { GovernanceSection } from '@/components/state-detail/GovernanceSection';
import { AttractivenessSection } from '@/components/state-detail/AttractivenessSection';
import { ProfileScore } from '@/components/state-detail/ProfileScore';
import { cn } from '@/lib/utils';

interface StateDetailClientProps {
  state: StateData;
}

const TABS = [
  { id: 'fiscal', label: 'FISCALITÉ', color: 'border-[#2979ff] text-[#2979ff]' },
  { id: 'engineering', label: 'INGÉNIERIE', color: 'border-[#00e676] text-[#00e676]' },
  { id: 'col', label: 'COÛT DE VIE', color: 'border-[#ffab00] text-[#ffab00]' },
  { id: 'governance', label: 'SOCIÉTÉ', color: 'border-[#00e5ff] text-[#00e5ff]' },
  { id: 'attractiveness', label: 'ATTRACTIVITÉ', color: 'border-[#ff6d00] text-[#ff6d00]' },
  { id: 'profile', label: 'CORRESPONDANCE', color: 'border-[#e040fb] text-[#e040fb]' },
];

export function StateDetailClient({ state }: StateDetailClientProps) {
  const [activeTab, setActiveTab] = useState('fiscal');

  return (
    <div className="flex flex-col gap-6">
      <StateHeader state={state} />

      <div className="flex gap-0 border-b border-[#1a1a1a]">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'px-4 py-2 text-xs font-bold tracking-widest font-mono transition-all',
              activeTab === tab.id
                ? `border-b-2 ${tab.color} bg-[#0d0d0d]`
                : 'text-[#ccc] hover:text-[#ccc] border-b-2 border-transparent',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div>
        {activeTab === 'fiscal' && <FiscalAnalysis state={state} />}
        {activeTab === 'engineering' && <EngineeringSection state={state} />}
        {activeTab === 'col' && <CostOfLiving state={state} />}
        {activeTab === 'governance' && <GovernanceSection state={state} />}
        {activeTab === 'attractiveness' && <AttractivenessSection state={state} />}
        {activeTab === 'profile' && <ProfileScore state={state} />}
      </div>
    </div>
  );
}
