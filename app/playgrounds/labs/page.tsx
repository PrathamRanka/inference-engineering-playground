import { SiteHeader } from '@/components/site-header';
import { InteractiveLabsHub } from '@/components/interactive-labs-hub';

export const metadata = {
  title: 'Interactive Inference Labs — Inference Engineering',
  description: 'Explore 18 interactive inference engineering experiments across models, hardware, caching, distributed serving and production.',
};

export default async function InteractiveLabsPage({ searchParams }: { searchParams: Promise<{lab?:string}> }) {\n  const { lab } = await searchParams;
  return <main><SiteHeader/><InteractiveLabsHub initialLab={lab}/><footer className="site-footer shell"><a className="brand" href="/">Inference Engineering</a><span>AN OPEN LEARNING PROJECT · 2026</span><a href="/#chapters">ALL CHAPTERS ↗</a></footer></main>;
}
