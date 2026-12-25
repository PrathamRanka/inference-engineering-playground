import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const root = path.join(process.cwd(), 'content/book-intelligence');
const metadata = path.join(root, 'metadata');
const indexPath = path.join(metadata, 'chapter-index.json');
const chapterIndex = JSON.parse(fs.readFileSync(indexPath, 'utf8')) as Array<{
  id: string; title: string; file: string; start: number; end: number;
  slug: string; subtitle: string; description: string;
}>;

assert.equal(chapterIndex.length, 8, 'Expected eight chapter entries');
const slugs = new Set<string>();
const chapterFiles = new Set<string>();

for (const entry of chapterIndex) {
  assert.ok(entry.slug && entry.title && entry.subtitle && entry.description, `Missing route metadata for chapter ${entry.id}`);
  assert.ok(!slugs.has(entry.slug), `Duplicate chapter slug: ${entry.slug}`);
  slugs.add(entry.slug);
  assert.ok(entry.start <= entry.end, `Invalid page range for ${entry.slug}`);
  assert.ok(!path.isAbsolute(entry.file) && !entry.file.split(/[\\/]/).includes('..'), `Unsafe chapter path: ${entry.file}`);
  const filePath = path.join(root, entry.file);
  assert.ok(fs.existsSync(filePath), `Missing chapter file: ${entry.file}`);
  chapterFiles.add(path.normalize(filePath));
  const document = parse(fs.readFileSync(filePath, 'utf8')) as { chapter?: { id?: string; title?: string; source_pages?: { start?: number; end?: number }; sections?: unknown[] } };
  assert.ok(document?.chapter, `Missing chapter root in ${entry.file}`);
  assert.equal(document.chapter.title, entry.title, `Chapter title mismatch in ${entry.file}`);
  assert.equal(Number(document.chapter.id), Number(entry.id), `Chapter id mismatch in ${entry.file}`);
  assert.ok(Array.isArray(document.chapter.sections), `Chapter sections must be an array in ${entry.file}`);
}

function walk(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

const structuredFiles = walk(root).filter((file) => /\\.(yaml|yml|json)$/.test(file));
for (const file of structuredFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.json')) JSON.parse(content);
  else parse(content);
}

for (const file of ['chapter-index.json', 'concept-index.json', 'topic-index.json']) {
  assert.ok(fs.existsSync(path.join(metadata, file)), `Missing metadata index: ${file}`);
}

console.log(`Content validation passed: ${chapterIndex.length} chapters and ${structuredFiles.length} structured data files parsed.`);
