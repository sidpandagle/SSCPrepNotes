import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeFigures from '@/lib/rehype-figures';

async function process(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeFigures)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return String(result);
}

describe('rehypeFigures', () => {
  it('converts figure blockquote to figure-block div', async () => {
    const html = await process('> **Figure 1.1** — Gravitational force diagram');
    expect(html).toContain('class="figure-block"');
    expect(html).toContain('class="figure-caption"');
    expect(html).toContain('Figure 1.1');
    expect(html).toContain('Gravitational force diagram');
    expect(html).not.toContain('<blockquote');
  });

  it('renders caption-only when no image file exists', async () => {
    const html = await process('> **Figure 99.99** — A non-existent figure');
    expect(html).toContain('figure-block');
    expect(html).not.toContain('<img');
    expect(html).toContain('Figure 99.99');
  });

  it('leaves regular blockquotes unchanged', async () => {
    const html = await process('> Just a regular quote');
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain('figure-block');
  });

  it('leaves bold-text blockquotes that are not Figure refs unchanged', async () => {
    const html = await process('> **Note** — something important');
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain('figure-block');
  });
});
