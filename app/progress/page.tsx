import { SiteHeader } from '@/components/site-header';
import { ProgressDashboard } from '@/components/platform-widgets';
export const metadata = { title:'Reading progress — Inference Engineering' };
export default function ProgressPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">YOUR LEARNING</div><h1>Keep your place.</h1><p className="platform-lead">Progress is stored locally in this browser. It is not synced across devices.</p><ProgressDashboard/></div></main>; }
