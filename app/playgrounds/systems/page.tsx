import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { InferenceSystemsLab } from '@/components/inference-systems-lab';

export const metadata = {
  title: 'Inference Systems Lab — Inference Engineering',
  description: 'Interactive experiments for paged KV cache, LoRA routing, speculative decoding, continuous batching and GPU trade-offs.',
};

export default function SystemsLabPage() {
  return <main><SiteHeader/><div className="systems-shell"><div className="playground-back"><Link href="/"><ArrowLeft size={14}/> BACK TO HOME</Link><span>PLAYGROUND 02 / SERVING SYSTEMS</span></div><InferenceSystemsLab/><div className="playground-footnote"><BookOpen size={15}/><span>All numbers are simplified learning estimates. Measure real workloads before making deployment decisions.</span><Link href="/#chapters">EXPLORE CHAPTERS <ArrowUpRight size={12}/></Link></div></div><footer className="site-footer shell"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={16}/></span><span>Inference Engineering</span></Link><span>AN OPEN LEARNING PROJECT · 2026</span><Link href="/#chapters">ALL CHAPTERS <ArrowUpRight size={12}/></Link></footer></main>;
}
