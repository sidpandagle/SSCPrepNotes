import fs from 'fs/promises';
import path from 'path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import rehypeObsidianCallouts from './rehype-obsidian-callouts';
import rehypeFigures from './rehype-figures';
import remarkHighlights from './remark-highlights';

const DEFAULT_MARKDOWN_DIR = path.join(process.cwd(), 'markdown');

export async function renderMarkdown(
  mdFile: string,
  markdownDir: string = DEFAULT_MARKDOWN_DIR
): Promise<string> {
  const filePath = path.join(markdownDir, mdFile);
  const source = await fs.readFile(filePath, 'utf-8');

  const result = await unified()
    .use(remarkParse)
    .use(remarkHighlights)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeObsidianCallouts)
    .use(rehypeFigures)
    .use(rehypeKatex)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(source);

  return String(result);
}
