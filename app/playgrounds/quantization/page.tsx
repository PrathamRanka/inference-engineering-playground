import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { QuantizationPrefillLab } from '@/components/quantization-prefill-lab';

export const metadata = {
  title: 'Quantisation & Prefill/Decode Lab — Inference Engineering',
  description: 'Explore model weight precision, memory requirements and prefill versus decode workloads.',
};

export default function QuantizationPage() {
  return <main><SiteHeader/><div className="inference-lab-shell"><QuantizationPrefillLab/><div className="playground-footnote"><BookOpen size={15}/><span>Use these estimates to build intuition, then profile a real model on target hardware.</span><Link href="/#chapters">EXPLORE CHAPTERS <ArrowUpRight size={12}/></Link></div></div><footer className="site-footer shell"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={16}/></span><span>Inference Engineering</span></Link><span>AN OPEN LEARNING PROJECT · 2026</span><Link href="/#chapters">ALL CHAPTERS <ArrowUpRight size={12}/></Link></footer></main>;
}
