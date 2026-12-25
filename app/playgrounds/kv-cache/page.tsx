import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen, Cpu } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { KVCachePlayground } from '@/components/kv-cache-playground';

export const metadata = {
  title: 'KV Cache Playground — Inference Engineering',
  description: 'Explore how sequence length, batch size, attention heads and precision affect KV cache memory.',
};

export default function KVCachePage() {
  return <main><SiteHeader/><div className="playground-shell">
    <div className="playground-back"><Link href="/"><ArrowLeft size={14}/> BACK TO HOME</Link><span>PLAYGROUND 01 / MEMORY</span></div>
    <div className="playground-heading"><div className="playground-eyebrow"><Cpu size={14}/> INTERACTIVE SYSTEMS LAB</div><h1>KV cache, <em>made visible.</em></h1><p>Change the shape of your workload and watch the memory requirement move. No GPU needed. Just the math behind inference.</p></div>
    <KVCachePlayground/>
    <section className="playground-explainer"><div><span>WHY IT MATTERS</span><h2>Longer context has a memory cost.</h2></div><p>During autoregressive generation, the model keeps previously computed keys and values so it does not need to recompute them for every new token. That cache grows with the number of layers, active sequences and cached tokens. Grouped-query attention reduces the number of KV heads, which can make the cache much smaller than a standard multi-head setup.</p></section>
    <div className="playground-footnote"><BookOpen size={15}/><span>Model presets are illustrative configurations. Select Custom to explore other architectures.</span><Link href="/#chapters">EXPLORE CHAPTERS <ArrowUpRight size={12}/></Link></div>
  </div><footer className="site-footer shell"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={16}/></span><span>Inference Engineering</span></Link><span>AN OPEN LEARNING PROJECT · 2026</span><Link href="/#chapters">ALL CHAPTERS <ArrowUpRight size={12}/></Link></footer></main>;
}
