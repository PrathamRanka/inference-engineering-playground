import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { chapters } from '@/lib/chapters';

export function generateStaticParams() { return chapters.map(({ slug }) => ({ slug })); }
export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = chapters.findIndex(chapter => chapter.slug === slug);
  if (index < 0) notFound();
  const chapter = chapters[index];
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  return <main><SiteHeader/><div className="reading-shell"><div className="reading-topline"><Link href="/#chapters"><ArrowLeft size={14}/> ALL CHAPTERS</Link><span>CHAPTER {chapter.number} <i/> PP. {chapter.pages}</span></div><div className="reading-progress"><span style={{ width: `${((index + 1) / chapters.length) * 100}%` }}/></div><article className="lesson"><div className="lesson-kicker">CHAPTER {chapter.number} <span/> {chapter.pages}</div><h1>{chapter.title}</h1><p className="lesson-deck">{chapter.subtitle}</p><div className="lesson-art"><div className="lesson-art-grid"/><div className="lesson-art-center"><BookOpen size={31}/><span>INFERENCE ENGINEERING</span><b>{chapter.number}</b></div><div className="lesson-art-caption">CHAPTER OVERVIEW <span>FIG. {chapter.number}.0</span></div></div><p className="lesson-intro">{chapter.description}</p><p className="lesson-paragraph">This chapter is part of the learning path. Its full topic-by-topic content will be connected from the structured Markdown knowledge base once book extraction and editorial review are complete.</p><div className="contents-block"><div className="contents-heading"><span>IN THIS CHAPTER</span><span>{chapter.topics.length} SECTIONS</span></div>{chapter.topics.map((topic, i) => <div className="topic-row" key={topic}><span className="topic-index">{chapter.number}.{i + 1}</span><span>{topic}</span><ChevronRight size={15}/></div>)}</div><div className="lesson-note"><span className="note-mark">i</span><p>Content placeholder. The final lesson will include original explanations, source references, custom figures, and interactive engineering playgrounds.</p></div><div className="lesson-pagination">{previous ? <Link href={`/chapters/${previous.slug}`}><span><ArrowLeft size={14}/> PREVIOUS CHAPTER</span><b>{previous.title}</b></Link> : <span/>}{next ? <Link href={`/chapters/${next.slug}`} className="next-chapter"><span>NEXT CHAPTER <ArrowRight size={14}/></span><b>{next.title}</b></Link> : <Link href="/#chapters">BACK TO CHAPTERS <ArrowUpRight size={14}/></Link>}</div></article></div><footer className="site-footer shell"><Link href="/" className="brand"><span className="brand-mark"><BookOpen size={16}/></span><span>Inference Engineering</span></Link><span>AN OPEN LEARNING PROJECT · 2026</span><Link href="/#chapters">ALL CHAPTERS <ArrowUpRight size={12}/></Link></footer></main>;
}
