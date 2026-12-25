import Link from 'next/link';
import { BookOpen, Github, Menu } from 'lucide-react';

export function SiteHeader() {
  return <header className="site-header"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={17}/></span><span>Inference Engineering</span></Link><div className="header-center">An interactive field guide to serving AI</div><nav className="header-actions"><Link href="/#chapters" className="header-link">Chapters</Link><Link href="/explore" className="header-link">Explore</Link><Link href="/playgrounds/kv-cache" className="header-link">KV Cache</Link><Link href="/playgrounds/systems" className="header-link">Systems Lab</Link><Link href="/playgrounds/quantization" className="header-link">Quantisation</Link><Link href="/playgrounds/labs" className="header-link">All Labs</Link><Link href="/search" className="header-link">Search</Link><Link href="/learning-paths" className="header-link">Paths</Link><a href="https://github.com/PrathamRanka/inference-engineering" className="icon-link" aria-label="GitHub"><Github size={17}/></a><button className="icon-link menu-button" aria-label="Open menu"><Menu size={19}/></button></nav></header>;
}
