import { CURRICULUM } from './curriculum';
import { readChapterContent } from './read-content';
import type { Block } from './content-schema';

export type SearchEntry = {
  id: string;
  stdId: string;
  subjId: string;
  chapterId: string;
  title: string;
  text: string;
};

function extractText(blocks: Block[]): string {
  return blocks.map(block => {
    switch (block.type) {
      case 'paragraph':   return block.text;
      case 'heading':     return block.text;
      case 'callout':     return `${block.title} ${block.body}`;
      case 'formula':     return block.label;
      case 'scientist':   return `${block.name} ${block.body}`;
      case 'solved_example':
        return [
          block.title ?? '',
          block.question,
          ...(block.given ?? []).map(kv => `${kv.key} ${kv.value}`),
          ...block.steps.map(s => `${s.label} ${s.content}`),
          block.answer,
        ].join(' ');
      case 'table':
        return [
          block.headers.join(' '),
          ...block.rows.map(r => r.join(' ')),
          block.caption ?? '',
        ].join(' ');
      case 'exercise':    return block.question;
      case 'figure':      return block.caption;
      case 'ad_slot':     return '';
      default:            return '';
    }
  }).join(' ').replace(/\s+/g, ' ').trim();
}

export async function generateSearchIndex(
  contentDir?: string
): Promise<SearchEntry[]> {
  const entries: SearchEntry[] = [];

  for (const std of CURRICULUM) {
    for (const subj of std.subjects) {
      for (const ch of subj.chapters) {
        if (!ch.contentFile) continue;
        const content = await readChapterContent(ch.contentFile, contentDir);
        entries.push({
          id: `${std.id}-${subj.id}-${ch.id}`,
          stdId: std.id,
          subjId: subj.id,
          chapterId: ch.id,
          title: ch.title,
          text: extractText(content.blocks),
        });
      }
    }
  }

  return entries;
}
