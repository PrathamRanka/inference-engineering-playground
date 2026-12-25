import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

type RawRecord = Record<string, unknown>;
type ChapterIndexEntry = {
  id: string;
  title: string;
  file: string;
  start: number;
  end: number;
  slug: string;
  subtitle: string;
  description: string;
};
export type LearningNode = {
  id: string;
  title: string;
  pages: string;
  concepts: Array<{ id: string; name: string; summary: string; page?: number }>;
  mechanisms: string[];
  whyItMatters?: string;
  examples: Array<{ description: string; concept?: string; outcome?: string; page?: number }>;
  topics: LearningNode[];
};
export type Chapter = {
  number: string;
  slug: string;
  title: string;
  pages: string;
  subtitle: string;
  description: string;
  topics: LearningNode[];
  concepts: LearningNode['concepts'];
  mechanisms: string[];
  examples: LearningNode['examples'];
};

const contentRoot = path.join(process.cwd(), 'content/book-intelligence');
const metadataRoot = path.join(contentRoot, 'metadata');
const chapterIndex = JSON.parse(
  fs.readFileSync(path.join(metadataRoot, 'chapter-index.json'), 'utf8'),
) as ChapterIndexEntry[];

function records(value: unknown): RawRecord[] {
  return Array.isArray(value)
    ? value.filter((item): item is RawRecord => !!item && typeof item === 'object')
    : [];
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string' && !item.startsWith('not_explicitly'))
    : [];
}

function nodeFrom(raw: RawRecord, fallbackId: string): LearningNode {
  const sourcePages = (raw.source_pages ?? {}) as RawRecord;
  const theory = (raw.theory ?? {}) as RawRecord;
  const concepts = records(raw.concepts).map((item) => ({
    id: String(item.id ?? item.name ?? ''),
    name: String(item.name ?? 'Concept'),
    summary: String(item.definition_summary ?? ''),
    page: typeof item.source_page === 'number' ? item.source_page : undefined,
  }));
  const examples = records(raw.examples).map((item) => ({
    description: String(item.description ?? ''),
    concept: typeof item.concept === 'string' ? item.concept : undefined,
    outcome: typeof item.outcome === 'string' ? item.outcome : undefined,
    page: typeof item.source_page === 'number' ? item.source_page : undefined,
  }));

  return {
    id: String(raw.id ?? fallbackId),
    title: String(raw.title ?? 'Untitled topic'),
    pages:
      typeof sourcePages.start === 'number' && typeof sourcePages.end === 'number'
        ? `${sourcePages.start}–${sourcePages.end}`
        : '',
    concepts,
    mechanisms: strings(theory.mechanisms),
    whyItMatters: typeof theory.why_it_matters === 'string' ? theory.why_it_matters : undefined,
    examples,
    topics: records(raw.topics).map((item) => nodeFrom(item, String(item.id ?? 'topic'))),
  };
}

export const chapters: Chapter[] = chapterIndex.map((entry) => {
  const chapterPath = path.resolve(contentRoot, entry.file);
  if (!chapterPath.startsWith(contentRoot + path.sep)) {
    throw new Error(`Invalid chapter data path: ${entry.file}`);
  }

  const raw = parse(fs.readFileSync(chapterPath, 'utf8')) as RawRecord;
  const chapter = (raw.chapter ?? {}) as RawRecord;
  const introduction = (chapter.introduction ?? {}) as RawRecord;
  const sourcePages = (chapter.source_pages ?? {}) as RawRecord;

  return {
    number: entry.id.padStart(2, '0'),
    slug: entry.slug,
    title: entry.title,
    pages: `${entry.start}–${entry.end}`,
    subtitle: entry.subtitle,
    description: entry.description,
    topics: records(chapter.sections).map((section) =>
      nodeFrom(section, String(section.id ?? 'section')),
    ),
    concepts: nodeFrom(introduction, entry.id).concepts,
    mechanisms: nodeFrom(introduction, entry.id).mechanisms,
    examples: nodeFrom(introduction, entry.id).examples,
  };
});

export function getChapter(slug: string) {
  return chapters.find((chapter) => chapter.slug === slug);
}
