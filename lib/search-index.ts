import { CURRICULUM } from './curriculum';
import { renderMarkdown } from './markdown';

export type SearchEntry = {
  id: string;
  stdId: string;
  subjId: string;
  chapterId: string;
  title: string;
  text: string;
};

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export async function generateSearchIndex(
  markdownDir?: string
): Promise<SearchEntry[]> {
  const entries: SearchEntry[] = [];

  for (const std of CURRICULUM) {
    for (const subj of std.subjects) {
      for (const ch of subj.chapters) {
        if (!ch.contentFile) continue;
        const html = await renderMarkdown(ch.contentFile, markdownDir);
        entries.push({
          id: `${std.id}-${subj.id}-${ch.id}`,
          stdId: std.id,
          subjId: subj.id,
          chapterId: ch.id,
          title: ch.title,
          text: stripHtml(html),
        });
      }
    }
  }

  return entries;
}
