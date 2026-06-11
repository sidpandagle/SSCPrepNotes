import { renderMarkdown } from '@/lib/markdown';
import path from 'path';

const MARKDOWN_DIR = path.join(process.cwd(), 'markdown');

describe('renderMarkdown', () => {
  it('renders a heading from a real markdown file', async () => {
    const html = await renderMarkdown('Ch01_Gravitation.md', MARKDOWN_DIR);
    expect(html).toContain('<h1');
    expect(html).toContain('Gravitation');
  });

  it('renders KaTeX math', async () => {
    const html = await renderMarkdown('Ch01_Gravitation.md', MARKDOWN_DIR);
    expect(html).toContain('katex');
  });

  it('transforms Obsidian callouts', async () => {
    const html = await renderMarkdown('Ch01_Gravitation.md', MARKDOWN_DIR);
    expect(html).toContain('callout');
    expect(html).toContain('callout-abstract');
  });
});
