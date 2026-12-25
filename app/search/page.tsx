import { SiteHeader } from '@/components/site-header';
import { SearchExperience } from '@/components/platform-widgets';
import { searchItems } from '@/lib/platform-data';
export const metadata = { title:'Search — Inference Engineering', description:'Search topics, concepts, equations and glossary terms.' };
export default function SearchPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">KNOWLEDGE INDEX</div><h1>Search the field guide.</h1><p className="platform-lead">Find a topic, concept, equation or glossary term.</p><SearchExperience items={searchItems}/></div></main>; }
