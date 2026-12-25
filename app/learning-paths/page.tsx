import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { LearningPaths } from '@/components/platform-widgets';
export const metadata = { title:'Learning paths — Inference Engineering' };
export default function PathsPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">GUIDED STUDY</div><h1>Choose your path.</h1><p className="platform-lead">Three routes through the same material, depending on what you already know and what you want to build.</p><LearningPaths/></div></main>; }
