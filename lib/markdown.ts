import fs from 'fs/promises';
import path from 'path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import rehypeObsidianCallouts from './rehype-obsidian-callouts';
import rehypeFigures from './rehype-figures';
import remarkHighlights from './remark-highlights';
import type { Plugin } from 'unified';
import type { Root, Paragraph } from 'mdast';
import { visit } from 'unist-util-visit';

// remark-math parses single-line $$...$$ as inlineMath inside a paragraph.
// When that's the paragraph's only child, it should be display (block) math.
const remarkDisplayMath: Plugin<[], Root> = () => (tree) => {
  visit(tree, 'paragraph', (node: Paragraph, index, parent) => {
    if (index === undefined || !parent) return;
    if (node.children.length === 1 && node.children[0].type === 'inlineMath') {
      const mathNode = node.children[0] as { type: string; value: string; data?: unknown };
      (parent.children as unknown[])[index] = {
        type: 'math',
        value: mathNode.value,
        data: { hName: 'div', hProperties: { className: ['math', 'math-display'] } },
      };
    }
  });
};

const DEFAULT_MARKDOWN_DIR = path.join(process.cwd(), 'markdown');

export async function renderMarkdown(
  mdFile: string,
  markdownDir: string = DEFAULT_MARKDOWN_DIR
): Promise<string> {
  const filePath = path.join(markdownDir, mdFile);
  const source = await fs.readFile(filePath, 'utf-8');

  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkHighlights)
    .use(remarkMath)
    .use(remarkDisplayMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeObsidianCallouts)
    .use(rehypeFigures)
    .use(rehypeKatex, { throwOnError: false, trust: true })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(source);

  return String(result);
}
