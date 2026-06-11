import { generateSearchIndex } from '@/lib/search-index';
import path from 'path';

const MARKDOWN_DIR = path.join(process.cwd(), 'markdown');

describe('generateSearchIndex', () => {
  it('returns an entry for each sci chapter', async () => {
    const entries = await generateSearchIndex(MARKDOWN_DIR);
    expect(entries.length).toBe(10);
    entries.forEach(e => {
      expect(e.id).toBeDefined();
      expect(e.stdId).toBe('std10');
      expect(e.subjId).toBe('sci');
      expect(e.chapterId).toBeDefined();
      expect(e.title).toBeDefined();
      expect(typeof e.text).toBe('string');
      expect(e.text.length).toBeGreaterThan(50);
    });
  });

  it('first entry is Gravitation', async () => {
    const entries = await generateSearchIndex(MARKDOWN_DIR);
    expect(entries[0].title).toBe('Gravitation');
    expect(entries[0].text).toContain('gravitational');
  });
});
