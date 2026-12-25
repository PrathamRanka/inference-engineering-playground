import { SiteHeader } from '@/components/site-header';
import { OriginalDiagrams } from '@/components/platform-widgets';
export const metadata = { title:'Original diagrams — Inference Engineering' };
export default function DiagramsPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">VISUAL EXPLAINERS</div><h1>See the system.</h1><p className="platform-lead">Original diagrams built for this learning project. These are conceptual illustrations, not reproduced book figures.</p><OriginalDiagrams/></div></main>; }
