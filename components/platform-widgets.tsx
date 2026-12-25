'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Search, Waypoints, ChevronDown } from 'lucide-react';
import type { Equation } from '@/lib/platform-data';

const topicPath = (id:string) => ({'0':'/chapters/inference','1':'/chapters/prerequisites','2':'/chapters/models','3':'/chapters/hardware','4':'/chapters/software','5':'/chapters/techniques','6':'/chapters/modalities','7':'/chapters/production'} as Record<string,string>)[id] ?? '/topics/' + id;\n\ntype SearchItem = { type:string; title:string; detail:string; href:string; keywords:string };
export function SearchExperience({ items }: { items: SearchItem[] }) {
  const [query,setQuery]=useState('');
  const [kind,setKind]=useState('All');
  const kinds=['All','Topic','Concept','Equation','Glossary'];
  const results=useMemo(()=>items.filter(item=>(kind==='All'||item.type===kind)&&(item.title+' '+item.detail+' '+item.keywords).toLowerCase().includes(query.toLowerCase())).slice(0,80),[items,query,kind]);
  return <section className="platform-search"><label><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try KV cache, attention, throughput..." autoFocus/></label><div className="platform-filters">{kinds.map(item=><button key={item} className={kind===item?'active':''} onClick={()=>setKind(item)}>{item}</button>)}</div><p className="platform-result-count">{results.length} RESULTS</p><div className="platform-list">{results.map((item,i)=><Link href={item.href} className="platform-list-row platform-search-result" key={item.type+item.title+i}><small>{item.type}</small><b>{item.title}</b><span>{item.detail}</span><ArrowUpRight size={14}/></Link>)}</div></section>;
}

export function EquationCard({ equation }: { equation: Equation }) {
  const [expanded,setExpanded]=useState(false);
  return <div className="equation-card"><small>{equation.provenance.replaceAll('_',' ').toUpperCase()} · P. {equation.source_page}</small><h2>{equation.name}</h2><div className="equation-formula"><code>{equation.latex}</code></div><button className="equation-expand" onClick={()=>setExpanded(!expanded)}>{expanded?'HIDE DETAILS':'EXPLORE VARIABLES + EXAMPLE'} <ChevronDown size={13}/></button>{expanded && <div className="equation-details"><p><b>Variables and units</b>{equation.variables_and_units}</p>{equation.conditions && <p><b>Conditions</b>{equation.conditions}</p>}{equation.example && <p><b>Example</b>{String(equation.example)}</p>}</div>}</div>;
}

export function TopicProgressButton({ topicId }: { topicId:string }) {
  const [done,setDone]=useState(false);
  useEffect(()=>{try{setDone((JSON.parse(localStorage.getItem('inference-progress-v1')||'[]') as string[]).includes(topicId));}catch{setDone(false);}},[topicId]);
  function toggle(){try{const ids:string[]=JSON.parse(localStorage.getItem('inference-progress-v1')||'[]');const next=done?ids.filter(id=>id!==topicId):[...new Set([...ids,topicId])];localStorage.setItem('inference-progress-v1',JSON.stringify(next));setDone(!done);}catch{setDone(!done);}}
  return <button className={'progress-toggle'+(done?' done':'')} onClick={toggle}>{done?<Check size={14}/>:<span className="progress-empty"/>}{done?'COMPLETED':'MARK TOPIC COMPLETE'}</button>;
}

const paths=[
 {id:'beginner',name:'Beginner · foundations',level:'START HERE',description:'Build a mental model of inference before touching serving infrastructure.',topics:['0','1','1.1','1.2','1.3','1.4','2','2.1','2.2','2.4','3','3.1','4','4.2','4.3']},
 {id:'intermediate',name:'Intermediate · serving systems',level:'BUILD SYSTEMS',description:'Understand memory, batching, caching, optimisation and inference engines.',topics:['2.2','2.4','2.5','3.1.2','4.1','4.3','4.5','5.1','5.2','5.3','5.4','5.5','7.2']},
 {id:'advanced',name:'Advanced · production inference',level:'GO DEEP',description:'Study distributed execution, multimodal workloads and production reliability.',topics:['3.2','3.3','3.4','4.4','5.4','5.5','6.1','6.2','6.3','6.4','6.5','6.6','7.1','7.2','7.3','7.4','7.5','7.6']},
];
export function LearningPaths(){
 const [completed,setCompleted]=useState<string[]>([]);
 useEffect(()=>{try{setCompleted(JSON.parse(localStorage.getItem('inference-progress-v1')||'[]'));}catch{setCompleted([]);}},[]);
 return <div className="learning-path-grid">{paths.map(path=>{const count=path.topics.filter(id=>completed.includes(id)).length;return <article className="learning-path-card" key={path.id}><small>{path.level}</small><h2>{path.name}</h2><p>{path.description}</p><div className="path-progress"><span style={{width:(count/path.topics.length*100)+'%'}}/></div><div className="path-count">{count} / {path.topics.length} topics completed</div><div className="path-topic-links">{path.topics.slice(0,5).map(id=><Link key={id} href={topicPath(id)}>Topic {id}</Link>)}</div><Link className="path-open" href={topicPath(path.topics[0])}>START PATH <ArrowUpRight size={14}/></Link></article>;})}</div>;
}

type Edge={source:string;relationship:string;target:string;explanation:string;source_refs?:Array<{section:string;page:number}>;basis?:string};
export function ConceptGraph({edges}:{edges:Edge[]}){
 const [filter,setFilter]=useState('');
 const filtered=edges.filter(edge=>(edge.source+' '+edge.relationship+' '+edge.target+' '+edge.explanation).toLowerCase().includes(filter.toLowerCase()));
 const nodes=Array.from(new Set(filtered.flatMap(edge=>[edge.source,edge.target])));
 const point=(name:string)=>{const index=nodes.indexOf(name);const columns=6;return {x:70+(index%columns)*130,y:55+Math.floor(index/columns)*88};};
 return <section className="concept-graph"><label className="labs-search"><Search size={14}/><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Filter concepts and relationships..."/></label><div className="graph-summary"><Waypoints size={16}/><span>{nodes.length} concepts · {filtered.length} relationships shown</span></div><div className="graph-canvas"><svg viewBox={'0 0 800 '+(Math.max(2,Math.ceil(nodes.length/6))*88+35)} role="img" aria-label="Concept relationship graph">{filtered.map((edge,i)=>{const a=point(edge.source);const b=point(edge.target);return <line key={i} x1={a.x+48} y1={a.y+15} x2={b.x+48} y2={b.y+15} stroke="#45694b" strokeWidth="1.2"/>;})}{nodes.map((name,i)=>{const p=point(name);return <g key={name}><rect x={p.x} y={p.y} width="96" height="30" rx="3" fill="#17231a" stroke="#52785a"/><text x={p.x+48} y={p.y+19} textAnchor="middle" fill="#dce8dc" fontSize="9">{name.length>16?name.slice(0,15)+'…':name}</text></g>;})}</svg></div><div className="graph-edges">{filtered.map((edge,i)=><article className="graph-edge" key={edge.source+edge.target+i}><div><b>{edge.source}</b><span>{edge.relationship.replaceAll('_',' ')}</span><b>{edge.target}</b></div><p>{edge.explanation}</p><small>{edge.source_refs?.map(ref=>'§ '+ref.section+', p. '+ref.page).join(' · ')} {edge.basis==='inferred'?'· inferred relationship':''}</small></article>)}</div></section>;
}

export function ProgressDashboard(){
 const [ids,setIds]=useState<string[]>([]);
 useEffect(()=>{try{setIds(JSON.parse(localStorage.getItem('inference-progress-v1')||'[]'));}catch{setIds([]);}},[]);
 return <div className="progress-dashboard"><div className="progress-total"><b>{ids.length}</b><span>topics completed in this browser</span></div><p>Mark individual topics complete from their topic pages. Your progress stays on this device.</p><div className="path-progress"><span style={{width:Math.min(100,ids.length/127*100)+'%'}}/></div><small>{Math.round(ids.length/127*100)}% of the 127-heading learning target (approximate)</small><button onClick={()=>{localStorage.removeItem('inference-progress-v1');setIds([]);}}>RESET LOCAL PROGRESS</button></div>;
}

export function OriginalDiagrams(){
 return <div className="diagram-grid">
  <article className="diagram-card"><small>01 · REQUEST LIFECYCLE</small><h2>From prompt to token stream</h2><div className="diagram-flow"><span>REQUEST</span><i>→</i><span>PREFILL</span><i>→</i><span>KV CACHE</span><i>→</i><span>DECODE</span><i>→</i><span>STREAM</span></div><p>Conceptual LLM serving flow. Prefill processes input tokens; decode repeatedly generates output tokens.</p></article>
  <article className="diagram-card"><small>02 · MEMORY MODEL</small><h2>What competes for VRAM?</h2><div className="memory-stack"><span style={{height:'35%'}}>WEIGHTS</span><span style={{height:'27%'}}>KV CACHE</span><span style={{height:'15%'}}>ACTIVATIONS</span><span style={{height:'23%'}}>RUNTIME + RESERVE</span></div><p>Illustrative stacked allocation. Actual proportions vary by model, context, batch, engine and workload.</p></article>
  <article className="diagram-card"><small>03 · BOTTLENECK</small><h2>Compute or memory?</h2><div className="diagram-flow vertical"><span>WORKLOAD INTENSITY</span><i>↓</i><span>COMPARE TO RIDGE POINT</span><i>↓</i><span>COMPUTE CEILING / BANDWIDTH CEILING</span><i>↓</i><span>LOWER CEILING LIMITS THROUGHPUT</span></div><p>A simplified roofline decision path. Use measured arithmetic intensity and achieved hardware performance for real analysis.</p></article>
  <article className="diagram-card"><small>04 · PRODUCTION ROUTING</small><h2>Route with more than one signal</h2><div className="diagram-flow vertical"><span>INCOMING REQUEST</span><i>↓</i><span>ADAPTER + PREFIX CACHE AFFINITY</span><i>↓</i><span>QUEUE DEPTH + GPU LOAD</span><i>↓</i><span>SELECT REPLICA</span></div><p>Conceptual routing signals. Cache affinity must be balanced against queueing delay and load skew.</p></article>
 </div>;
}
