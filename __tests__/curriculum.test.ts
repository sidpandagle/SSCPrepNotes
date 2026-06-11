import { CURRICULUM, getAllChapters, getChapter } from '@/lib/curriculum';

describe('CURRICULUM', () => {
  it('has two standards: std10 and std12', () => {
    expect(CURRICULUM.map(s => s.id)).toEqual(['std10', 'std12']);
  });

  it('std10 has sci and mat subjects', () => {
    const std10 = CURRICULUM.find(s => s.id === 'std10')!;
    expect(std10.subjects.map(s => s.id)).toEqual(['sci', 'mat']);
  });

  it('std10 sci chapters have mdFile', () => {
    const std10 = CURRICULUM.find(s => s.id === 'std10')!;
    const sci = std10.subjects.find(s => s.id === 'sci')!;
    expect(sci.chapters.length).toBeGreaterThan(0);
    sci.chapters.forEach(ch => {
      expect(ch.mdFile).toBeDefined();
    });
  });

  it('non-sci chapters have no mdFile', () => {
    const std10 = CURRICULUM.find(s => s.id === 'std10')!;
    const mat = std10.subjects.find(s => s.id === 'mat')!;
    mat.chapters.forEach(ch => {
      expect(ch.mdFile).toBeUndefined();
    });
  });

  it('getAllChapters returns all chapters flat', () => {
    const all = getAllChapters();
    expect(all.length).toBeGreaterThan(10);
    all.forEach(ch => {
      expect(ch.id).toBeDefined();
      expect(ch.stdId).toBeDefined();
      expect(ch.subjId).toBeDefined();
    });
  });

  it('getChapter finds by stdId/subjId/chapterId', () => {
    const ch = getChapter('std10', 'sci', 'ch01');
    expect(ch).toBeDefined();
    expect(ch!.title).toBe('Gravitation');
    expect(ch!.mdFile).toBe('Ch01_Gravitation.md');
  });
});
