import { notFound } from 'next/navigation';
import { CURRICULUM, getAllChapters, getChapter } from '@/lib/curriculum';
import { readChapterContent } from '@/lib/read-content';
import { BlockRenderer } from '@/components/BlockRenderer';
import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';

interface PageProps {
  params: { stdId: string; subjId: string; chapterId: string };
}

export async function generateStaticParams() {
  return getAllChapters()
    .filter(ch => ch.contentFile)
    .map(ch => ({ stdId: ch.stdId, subjId: ch.subjId, chapterId: ch.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const ch = getChapter(params.stdId, params.subjId, params.chapterId);
  return { title: ch ? `${ch.title} — SSCPrepNotes` : 'SSCPrepNotes' };
}

export default async function ChapterPage({ params }: PageProps) {
  const { stdId, subjId, chapterId } = params;
  const ch = getChapter(stdId, subjId, chapterId);
  if (!ch || !ch.contentFile) notFound();

  const content = await readChapterContent(ch.contentFile);

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Header */}
      <header className="no-print sticky top-0 z-10 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 px-6 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {stdId.replace('std', 'Std ')} / {subjId.toUpperCase()}
          </span>
          <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate leading-tight">
            {content.title}
          </h1>
        </div>
        <SearchBar />
        <ThemeToggle />
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          curriculum={CURRICULUM}
          stdId={stdId}
          subjId={subjId}
          currentChapterId={chapterId}
        />
        <main className="flex-1 overflow-y-auto py-10">
          <div className="px-9 max-w-[720px] mx-auto">
            {/* Hero */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 text-white rounded-xl px-10 py-9 mb-9">
              <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">
                Chapter {content.num} · {content.subject} — Grade {content.grade}
              </div>
              <h1 className="text-3xl font-extrabold mb-4">
                {content.emoji} {content.title}
              </h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {content.topics.map(t => (
                  <span key={t} className="bg-white/15 border border-white/30 rounded-full px-3 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Content blocks */}
            <BlockRenderer blocks={content.blocks} />
          </div>
        </main>
      </div>
    </div>
  );
}
