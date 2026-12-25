import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

type RawRecord = Record<string, unknown>;
type ChapterIndexEntry = { id: string; title: string; file: string; start: number; end: number };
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

const root = path.join(process.cwd(), 'book-intelligence');
const chapterIndex = JSON.parse(fs.readFileSync(path.join(root, 'metadata/chapter-index.json'), 'utf8')) as ChapterIndexEntry[];
const slugs = ['inference', 'prerequisites', 'models', 'hardware', 'software', 'techniques', 'modalities', 'production'];
const subtitles = [
  'the systems behind serving generative ai',
  'know what you are optimising for',
  'what actually happens inside the model',
  'reading a gpu spec sheet like it means something',
  'from cuda kernels to inference engines',
  'make every token cheaper and faster',
  'inference beyond text',
  'run inference systems in the real world',
];
const descriptions = [
  'Build a mental model of inference, from a model request to the infrastructure that serves it.',
  'Understand workload constraints, model selection, latency, throughput, and quality.',
  'Explore neural networks, transformer mechanics, attention, MoE, and generative visual models.',
  'Understand GPU compute, memory hierarchy, accelerator generations, and deployment shapes.',
  'Follow the software stack from low-level kernels to production inference runtimes.',
  'Explore the core techniques used to improve inference performance and efficiency.',
  'Understand the serving requirements of vision, embeddings, speech, image, and video models.',
  'Bring models into production with containers, autoscaling, routing, reliability, and observability.',
];

function records(value: unknown): RawRecord[] {
  return Array.isArray(value) ? value.filter((item): item is RawRecord => !!item && typeof item === 'object') : [];
}
function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && !item.startsWith('not_explicitly')) : [];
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
  const children = records(raw.topics).map((item) => nodeFrom(item, String(item.id ?? 'topic')));
  const mechanisms = strings(theory.mechanisms);
  return {
    id: String(raw.id ?? fallbackId),
    title: String(raw.title ?? 'Untitled topic'),
    pages: typeof sourcePages.start === 'number' && typeof sourcePages.end === 'number' ? `${sourcePages.start}–${sourcePages.end}` : '',
    concepts, mechanisms,
    whyItMatters: typeof theory.why_it_matters === 'string' ? theory.why_it_matters : undefined,
    examples, topics: children,
  };
}

export const chapters: Chapter[] = chapterIndex.map((entry, index) => {
  const raw = parse(fs.readFileSync(path.join(root, entry.file), 'utf8')) as RawRecord;
  const chapter = (raw.chapter ?? {}) as RawRecord;
  const introduction = (chapter.introduction ?? {}) as RawRecord;
  const sections = records(chapter.sections).map((section) => nodeFrom(section, String(section.id ?? 'section')));
  const intro = nodeFrom(introduction, entry.id);
  return {
    number: entry.id.padStart(2, '0'),
    slug: slugs[index],
    title: entry.title,
    pages: `${entry.start}–${entry.end}`,
    subtitle: subtitles[index],
    description: descriptions[index],
    topics: sections,
    concepts: intro.concepts,
    mechanisms: intro.mechanisms,
    examples: intro.examples,
  };
});

export function getChapter(slug: string) {
  return chapters.find((chapter) => chapter.slug === slug);
}
