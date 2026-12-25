import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, BookOpen, FlaskConical } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { allTopics, equations, findTopic, topicHref } from '@/lib/platform-data';
import { TopicProgressButton } from '@/components/platform-widgets';

export function generateStaticParams() { return allTopics.map(topic => ({ id: topic.id })); }

export default async function TopicPage({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const topic = findTopic(id);
  if (!topic) notFound();
  const related = equations.filter(item => item.topic_id === id);
  const children = allTopics.filter(item => item.parentId === id);
  const labForTopic = id.startsWith('2.4') || id === '2.5' ? 'roofline' : id.startsWith('2.2') ? 'attention' : id.startsWith('3.1') || id === '5.4' ? 'vram' : id.startsWith('5.3') ? 'prefix-cache' : id.startsWith('5.1') ? 'quantization' : id.startsWith('7.2') ? 'autoscaling' : id.startsWith('4.1') ? 'kernel-fusion' : id.startsWith('5.5') ? 'disaggregation' : id.startsWith('6.') ? 'multimodal' : null;
  return <main><SiteHeader/><article className="platform-shell topic-page">
    <div className="platform-crumb"><Link href={`/chapters/${topic.chapterSlug}`}><ArrowLeft size={13}/> {topic.chapterTitle}</Link><span>TOPIC {topic.id}</span></div>
    <div className="platform-kicker">CHAPTER {topic.chapterNumber} · PAGES {topic.pages || '—'}</div>
    <h1>{topic.title}</h1>
    {topic.whyItMatters && <p className="platform-lead">{topic.whyItMatters}</p>}
    <div className="topic-actions"><TopicProgressButton topicId={topic.id}/><Link href="/search">SEARCH RELATED CONCEPTS <ArrowUpRight size={13}/></Link></div>
    {labForTopic && <section className="platform-section"><h2>Try it in a playground</h2><Link className="platform-lab-link" href={'/playgrounds/labs?lab='+labForTopic}><FlaskConical size={15}/> OPEN RELATED LAB <ArrowUpRight size={13}/></Link></section>}
    {topic.mechanisms.length > 0 && <section className="platform-section"><h2>Core mechanisms</h2><ul className="mechanism-list">{topic.mechanisms.map((item,i)=><li key={i}>{item}</li>)}</ul></section>}
    {topic.concepts.length > 0 && <section className="platform-section"><h2>Key concepts</h2><div className="concept-grid">{topic.concepts.map(item=><article className="concept-card" key={item.id}><h3>{item.name}</h3><p>{item.summary}</p></article>)}</div></section>}
    {topic.examples.length > 0 && <section className="platform-section"><h2>Examples</h2>{topic.examples.map((item,i)=><article className="platform-list-row" key={i}><b>{item.concept ?? 'Example'}</b><p>{item.description}</p>{item.outcome && <small>{item.outcome}</small>}</article>)}</section>}
    {related.length > 0 && <section className="platform-section"><h2>Equations in this topic</h2>{related.map(item=><Link className="platform-list-row platform-link-row" href={`/equations#${item.id}`} key={item.id}><b>{item.name}</b><span>VIEW EQUATION ↗</span></Link>)}</section>}
    {children.length > 0 && <section className="platform-section"><h2>Subtopics</h2><div className="platform-topic-grid">{children.map(item=><Link href={topicHref(item.id)} key={item.id}><span>{item.id}</span><b>{item.title}</b><ArrowUpRight size={14}/></Link>)}</div></section>}
    <div className="platform-note"><BookOpen size={15}/> This topic page uses the project's paraphrased learning notes and source-page references. It does not reproduce the book's original text or figures.</div>
  </article><footer className="site-footer shell"><Link href="/" className="brand">Inference Engineering</Link><span>TOPIC READER</span><Link href="/playgrounds/labs">OPEN LABS <FlaskConical size={12}/></Link></footer></main>;
}
