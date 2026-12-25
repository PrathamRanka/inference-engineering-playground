import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { ArrowUpRight, BookOpen, BrainCircuit, ChartNoAxesCombined, FlaskConical, GitBranch, GraduationCap, Library, Network, Search } from 'lucide-react';
const items=[
 {title:'Search everything',description:'Find topics, concepts, equations and glossary terms.',href:'/search',icon:Search},
 {title:'Topic library',description:'Open the 127 individual topic pages from the learning map.',href:'/chapters/inference',icon:BookOpen},
 {title:'Glossary',description:'Browse 208 terms and their linked topics.',href:'/glossary',icon:Library},
 {title:'Equation library',description:'Explore formulas, variables, units and examples.',href:'/equations',icon:BrainCircuit},
 {title:'Concept graph',description:'Explore 51 relationships between inference concepts.',href:'/concepts',icon:Network},
 {title:'Learning paths',description:'Follow beginner, intermediate or advanced routes.',href:'/learning-paths',icon:GraduationCap},
 {title:'Interactive labs',description:'Experiment with 18 inference systems models.',href:'/playgrounds/labs',icon:FlaskConical},
 {title:'Original diagrams',description:'Visual explainers for serving, memory and routing.',href:'/diagrams',icon:GitBranch},
 {title:'Benchmark gallery',description:'Reproducible results with hardware and workload details.',href:'/benchmarks',icon:ChartNoAxesCombined},
 {title:'Reading progress',description:'Track completed topics in this browser.',href:'/progress',icon:ChartNoAxesCombined},
 {title:'References',description:'Papers, books and further reading.',href:'/references',icon:Library},
];
export const metadata={title:'Explore — Inference Engineering'};
export default function ExplorePage(){return <main><SiteHeader/><div className="platform-shell"><div className="platform-kicker">THE LEARNING TOOLKIT</div><h1>Explore the platform.</h1><p className="platform-lead">Lessons, references and hands-on tools. Pick a way in and follow the connections.</p><div className="explore-grid">{items.map(item=><Link href={item.href} key={item.title} className="explore-card"><item.icon size={18}/><h2>{item.title}</h2><p>{item.description}</p><span>OPEN <ArrowUpRight size={13}/></span></Link>)}</div></div></main>;}
