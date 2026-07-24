import { notFound } from 'next/navigation';
import { StateDetailClient } from './state-detail-client';
import statesData from '@/data/states.json';
import type { StateData } from '@/types/state';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const states = statesData as StateData[];
  return states.map((state) => ({ slug: state.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const states = statesData as StateData[];
  const state = states.find((s) => s.slug === slug);
  if (!state) return { title: 'State Not Found' };
  return {
    title: `${state.name} (${state.id}) — ExpatMap`,
    description: `Complete fiscal, economic, and cultural analysis of ${state.name}. Tax burden rank #${state.fiscality.overallTaxBurdenRank} · Engineer score ${state.engineerProfileScore.overallScore}/100 · ${state.fiscality.incomeTax.ratesRange} income tax.`,
  };
}

export default async function StatePage({ params }: PageProps) {
  const { slug } = await params;
  const states = statesData as StateData[];
  const state = states.find((s) => s.slug === slug);

  if (!state) notFound();

  return <StateDetailClient state={state} />;
}
