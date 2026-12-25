import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { chapters, type LearningNode } from '@/lib/book-data';

const root = path.join(process.cwd(), 'content/book-intelligence');
function yaml<T>(file: string): T { return parse(fs.readFileSync(path.join(root, file), 'utf8')) as T; }

export type TopicRecord = LearningNode & { chapterSlug: string; chapterTitle: string; chapterNumber: string; parentId?: string };
export type GlossaryTerm = { term: string; summary: string; linked_topic?: string | null; glossary_page?: number };
export type Equation = { id: string; name: string; latex: string; variables_and_units: string; conditions: string; source_page: number; provenance: string; topic_id: string; example: string | number };

function flatten(nodes: LearningNode[], chapter: typeof chapters[number], parentId?: string): TopicRecord[] {
  return nodes.flatMap(node => [
    { ...node, chapterSlug: chapter.slug, chapterTitle: chapter.title, chapterNumber: chapter.number, parentId },
    ...flatten(node.topics, chapter, node.id),
  ]);
}
export const allTopics: TopicRecord[] = chapters.flatMap(chapter => flatten(chapter.topics, chapter));
export const glossary: GlossaryTerm[] = yaml<{ entries: GlossaryTerm[] }>('appendices/appendix-a-glossary.yaml').entries;
export const equations: Equation[] = yaml<{ equations: Equation[] }>('technical-reference/equations.yaml').equations;
export const conceptEdges = yaml<{ concept_edges: Array<{source:string;relationship:string;target:string;explanation:string;source_refs?:Array<{section:string;page:number}>;basis?:string}> }>('learning-architecture/concept-dependencies.yaml').concept_edges;
export const conceptIndex = JSON.parse(fs.readFileSync(path.join(root, 'metadata/concept-index.json'), 'utf8')) as Array<{id:string;name:string;occurrences:Array<{topic:string;page:number}>}>;
export const references = yaml<{ resources: Array<{category:string;title:string;citation:string;url:string;page:number;url_verified?:boolean}>; next_books:Array<{title:string;author:string;publisher:string;year:number}>; blog?:string }>('appendices/appendix-b-recommended-reading.yaml');

export function findTopic(id: string) { return allTopics.find(topic => topic.id === id); }
export function chapterForTopic(id: string) { return allTopics.find(topic => topic.id === id)?.chapterSlug; }
export function topicHref(id: string) { const chapter = chapters.find(item => item.number === id.padStart(2, '0')); return chapter ? '/chapters/' + chapter.slug : id === 'P' ? '/chapters/inference' : '/topics/' + encodeURIComponent(id); }
export const searchItems = [
  ...allTopics.map(item => ({ type:'Topic', title:item.title, detail:'Chapter ' + item.chapterNumber + ' · pp. ' + item.pages, href:topicHref(item.id), keywords:item.id })),
  ...glossary.map(item => ({ type:'Glossary', title:item.term, detail:item.summary, href:'/glossary#' + encodeURIComponent(item.term), keywords:item.linked_topic ?? '' })),
  ...equations.map(item => ({ type:'Equation', title:item.name, detail:item.variables_and_units, href:'/equations#' + item.id, keywords:item.topic_id })),
  ...conceptIndex.map(item => ({ type:'Concept', title:item.name, detail:item.occurrences.map(x => 'Topic ' + x.topic).join(', '), href:topicHref(item.occurrences[0]?.topic ?? '0'), keywords:item.id })),
];
