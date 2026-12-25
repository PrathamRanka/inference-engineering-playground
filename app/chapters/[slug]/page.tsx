import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { chapters, type LearningNode } from '@/lib/book-data';

export function generateStaticParams() {
  return chapters.map(({ slug }) => ({ slug }));
}

function TopicBlock({ topic, chapterNumber }: { topic: LearningNode; chapterNumber: string }) {
  return (
    <section className="data-topic" id={topic.id.replaceAll('.', '-')}>
      <div className="data-topic-heading"><span className="topic-index">{topic.id}</span><h2>{topic.title}</h2><span className="data-pages">{topic.pages ? `PP. ${topic.pages}` : ''}</span></div>
      {topic.mechanisms.length > 0 && <ul className="mechanism-list">{topic.mechanisms.map((item, index) => <li key={index}>{item}</li>)}</ul>}
      {topic.whyItMatters && <p className="why-card"><b>WHY IT MATTERS</b>{topic.whyItMatters}</p>}
      {topic.concepts.length > 0 && <div className="concept-grid">{topic.concepts.map((concept) => <article className="concept-card" key={concept.id}><h3>{concept.name}</h3><p>{concept.summary}</p>{concept.page && <span> SOURCE P. {concept.page}</span>}</article>)}</div>}
      {topic.examples.length > 0 && <div className="example-list"><h3>Examples</h3>{topic.examples.map((example, index) => <article key={index}><b>{example.concept ?? 'Example'}</b><p>{example.description}</p>{example.outcome && <p className="example-outcome">{example.outcome}</p>}</article>)}</div>}
      {topic.topics.map((child) => <TopicBlock key={child.id} topic={child} chapterNumber={chapterNumber} />)}
    </section>
  );
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = chapters.findIndex((chapter) => chapter.slug === slug);
  if (index < 0) notFound();
  const chapter = chapters[index];
  const previous = chapters[index - 1];
  const next = chapters[index + 1];

  return <main><SiteHeader/><div className="reading-shell">
    <div className="reading-topline"><Link href="/#chapters"><ArrowLeft size={14}/> ALL CHAPTERS</Link><span>CHAPTER {chapter.number} <i/> PP. {chapter.pages}</span></div>
    <div className="reading-progress"><span style={{ width: `${((index + 1) / chapters.length) * 100}%` }}/></div>
    <div className="lesson-grid">
      <aside className="chapter-sidebar" aria-label="Chapter navigation">
        <div className="sidebar-label">YOUR LEARNING PATH</div>
        {chapters.map((item) => <Link key={item.slug} href={`/chapters/${item.slug}`} className={item.slug === chapter.slug ? 'sidebar-chapter active' : 'sidebar-chapter'}><span>{item.number}</span>{item.title}</Link>)}
        <div className="sidebar-divider"/>
        <div className="sidebar-label">IN THIS CHAPTER</div>
        {chapter.topics.map((topic) => <a key={topic.id} className="sidebar-topic" href={`#${topic.id.replaceAll('.', '-')}`}><span>{topic.id}</span>{topic.title}</a>)}
      </aside>
      <article className="lesson">
      <div className="lesson-kicker">CHAPTER {chapter.number} <span/> {chapter.pages}</div>
      <h1>{chapter.title}</h1><p className="lesson-deck">{chapter.subtitle}</p>
      <div className="lesson-art"><div className="lesson-art-grid"/><div className="lesson-art-center"><BookOpen size={31}/><span>INFERENCE ENGINEERING</span><b>{chapter.number}</b></div><div className="lesson-art-caption">CHAPTER OVERVIEW <span>CHAPTER {chapter.number}</span></div></div>
      <p className="lesson-intro">{chapter.description}</p>
      {chapter.mechanisms.length > 0 && <div className="contents-block"><div className="contents-heading"><span>CORE IDEAS</span><span>{chapter.mechanisms.length} NOTES</span></div>{chapter.mechanisms.map((item, i) => <div className="topic-row" key={i}><span className="topic-index">{String(i + 1).padStart(2, '0')}</span><span>{item}</span></div>)}</div>}
      {chapter.concepts.length > 0 && <section className="data-topic"><div className="data-topic-heading"><span className="topic-index">00</span><h2>Key concepts</h2></div><div className="concept-grid">{chapter.concepts.map((concept) => <article className="concept-card" key={concept.id}><h3>{concept.name}</h3><p>{concept.summary}</p>{concept.page && <span>SOURCE P. {concept.page}</span>}</article>)}</div></section>}
      <div className="contents-block"><div className="contents-heading"><span>IN THIS CHAPTER</span><span>{chapter.topics.length} SECTIONS</span></div>{chapter.topics.map((topic) => <a className="topic-row" key={topic.id} href={`#${topic.id.replaceAll('.', '-')}`}><span className="topic-index">{topic.id}</span><span>{topic.title}</span><ChevronRight size={15}/></a>)}</div>
      {chapter.topics.map((topic) => <TopicBlock key={topic.id} topic={topic} chapterNumber={chapter.number}/>)}
      <div className="lesson-note"><span className="note-mark">i</span><p>Content is loaded from the structured book-intelligence dataset. Source page references are retained. Figure artwork and code listings remain subject to the dataset's visual verification status.</p></div>
      <div className="lesson-pagination">{previous ? <Link href={`/chapters/${previous.slug}`}><span><ArrowLeft size={14}/> PREVIOUS CHAPTER</span><b>{previous.title}</b></Link> : <span/>}{next ? <Link href={`/chapters/${next.slug}`} className="next-chapter"><span>NEXT CHAPTER <ArrowRight size={14}/></span><b>{next.title}</b></Link> : <Link href="/#chapters">BACK TO CHAPTERS <ArrowUpRight size={14}/></Link>}</div>
      </article>
    </div>
  </div><footer className="site-footer shell"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={16}/></span><span>Inference Engineering</span></Link><span>AN OPEN LEARNING PROJECT · 2026</span><Link href="/#chapters">ALL CHAPTERS <ArrowUpRight size={12}/></Link></footer></main>;
}
