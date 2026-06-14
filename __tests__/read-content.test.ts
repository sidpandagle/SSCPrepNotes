import path from 'path';
import { readChapterContent } from '@/lib/read-content';

const FIXTURES = path.join(__dirname, 'fixtures/content');

describe('readChapterContent', () => {
  it('parses a valid JSON content file', async () => {
    const content = await readChapterContent('std10/sci/ch01.json', FIXTURES);
    expect(content.title).toBe('Test Chapter');
    expect(content.blocks).toHaveLength(1);
    expect(content.blocks[0].type).toBe('paragraph');
  });

  it('throws when file does not exist', async () => {
    await expect(readChapterContent('nope.json', FIXTURES)).rejects.toThrow();
  });
});
