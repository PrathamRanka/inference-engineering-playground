import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { glossary, topicHref } from '@/lib/platform-data';
export const metadata = { title:'Glossary — Inference Engineering' };
export default function GlossaryPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">REFERENCE · {glossary.length} TERMS</div><h1>Inference glossary.</h1><p className="platform-lead">Short, paraphrased notes with links back to the relevant topics.</p><div className="platform-list">{glossary.map(item=><article className="platform-list-row" id={item.term} key={item.term}><h2>{item.term}</h2><p>{item.summary}</p>{item.linked_topic && <Link href={topicHref(item.linked_topic)}>TOPIC {item.linked_topic} ↗</Link>}</article>)}</div></div></main>; }
