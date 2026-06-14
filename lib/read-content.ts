import fs from 'fs/promises';
import path from 'path';
import type { ChapterContent } from './content-schema';

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), 'content');

export async function readChapterContent(
  contentFile: string,
  contentDir: string = DEFAULT_CONTENT_DIR
): Promise<ChapterContent> {
  const filePath = path.join(contentDir, contentFile);
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw) as ChapterContent;
}
