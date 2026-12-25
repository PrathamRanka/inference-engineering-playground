import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { equations, topicHref } from '@/lib/platform-data';
import { EquationCard } from '@/components/platform-widgets';
export const metadata = { title:'Equation library — Inference Engineering' };
export default function EquationsPage(){ return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">REFERENCE · {equations.length} EQUATIONS</div><h1>Equation library.</h1><p className="platform-lead">Explore the notation, units, assumptions and source context behind each formula.</p><div className="platform-list">{equations.map(item=><section className="platform-list-row" id={item.id} key={item.id}><EquationCard equation={item}/><Link href={topicHref(item.topic_id)}>TOPIC {item.topic_id} ↗</Link></section>)}</div></div></main>; }
