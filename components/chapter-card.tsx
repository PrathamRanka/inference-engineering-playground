import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { chapters } from '@/lib/chapters';
type Chapter = (typeof chapters)[number];
export function ChapterCard({ chapter }: { chapter: Chapter }) {
  return <Link className="chapter-card" href={`/chapters/${chapter.slug}`}><div className="chapter-card-top"><span>CHAPTER {chapter.number}</span><span>PP. {chapter.pages}</span></div><h3>{chapter.title}</h3><p className="chapter-subtitle">{chapter.subtitle}</p><p className="chapter-description">{chapter.description}</p><div className="chapter-card-bottom"><span>{chapter.topics.length} learning sections</span><ArrowUpRight size={17}/></div></Link>;
}
