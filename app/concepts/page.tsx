import { SiteHeader } from '@/components/site-header';
import { ConceptGraph } from '@/components/platform-widgets';
import { conceptEdges } from '@/lib/platform-data';
export const metadata = { title:'Concept graph — Inference Engineering' };
export default function GraphPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">KNOWLEDGE MAP · {conceptEdges.length} RELATIONSHIPS</div><h1>How concepts connect.</h1><p className="platform-lead">A navigable view of the dependencies and relationships in the learning dataset.</p><ConceptGraph edges={conceptEdges}/></div></main>; }
