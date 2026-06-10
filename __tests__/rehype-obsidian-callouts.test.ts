import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeObsidianCallouts from '@/lib/rehype-obsidian-callouts';

async function process(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeObsidianCallouts)
    .use(rehypeStringify)
    .process(markdown);
  return String(result);
}

describe('rehypeObsidianCallouts', () => {
  it('transforms [!note] blockquote into callout div', async () => {
    const html = await process('> [!note] My Note\n> Content here');
    expect(html).toContain('class="callout callout-note"');
    expect(html).toContain('class="callout-header"');
    expect(html).toContain('class="callout-body"');
    expect(html).toContain('My Note');
    expect(html).not.toContain('<blockquote');
  });

  it('injects correct icon for each type', async () => {
    const cases: [string, string][] = [
      ['note', '📝'], ['tip', '💡'], ['abstract', '📋'],
      ['question', '❓'], ['info', '🧑‍🔬'], ['warning', '⚠️'],
      ['example', '🔬'], ['important', '📌'],
    ];
    for (const [type, icon] of cases) {
      const html = await process(`> [!${type}] Title\n> Body`);
      expect(html).toContain(`callout-${type}`);
      expect(html).toContain(icon);
    }
  });

  it('transforms [!tip] callout', async () => {
    const html = await process('> [!tip] Use of ICT\n> Collect videos');
    expect(html).toContain('callout-tip');
    expect(html).toContain('Use of ICT');
  });

  it('transforms [!abstract] with no title (uses type as title)', async () => {
    const html = await process('> [!abstract]\n> Topics covered here');
    expect(html).toContain('callout-abstract');
    expect(html).toContain('Abstract');
  });

  it('leaves regular blockquotes unchanged', async () => {
    const html = await process('> This is a regular blockquote');
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain('callout');
  });

  it('transforms [!question] callout', async () => {
    const html = await process('> [!question] Can you recall?\n> What is gravity?');
    expect(html).toContain('callout-question');
    expect(html).toContain('Can you recall?');
  });

  it('transforms [!example] callout (previously unsupported)', async () => {
    const html = await process('> [!example] Try This\n> Rotate the stone');
    expect(html).toContain('callout-example');
    expect(html).toContain('🔬');
    expect(html).not.toContain('<blockquote');
  });

  it('transforms [!important] callout (previously unsupported)', async () => {
    const html = await process('> [!important] Definition\n> Centripetal force');
    expect(html).toContain('callout-important');
    expect(html).toContain('📌');
    expect(html).not.toContain('<blockquote');
  });
});
