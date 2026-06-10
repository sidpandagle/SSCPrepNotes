import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import remarkHighlights from '@/lib/remark-highlights';

async function process(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkHighlights)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return String(result);
}

describe('remarkHighlights', () => {
  it('converts ==term== to <mark class="term">', async () => {
    const html = await process('The ==gravitational force== is universal.');
    expect(html).toContain('<mark class="term">gravitational force</mark>');
    expect(html).not.toContain('==');
  });

  it('handles multiple highlights in one paragraph', async () => {
    const html = await process('Both ==centripetal== and ==gravitational== forces act here.');
    expect(html).toContain('<mark class="term">centripetal</mark>');
    expect(html).toContain('<mark class="term">gravitational</mark>');
  });

  it('leaves text without == unchanged', async () => {
    const html = await process('No highlights here.');
    expect(html).not.toContain('mark');
    expect(html).toContain('No highlights here.');
  });

  it('preserves surrounding text', async () => {
    const html = await process('This is ==important== now.');
    expect(html).toContain('This is ');
    expect(html).toContain('<mark class="term">important</mark>');
    expect(html).toContain(' now.');
  });
});
