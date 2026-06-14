import { notFound } from 'next/navigation';
import { CURRICULUM, getAllChapters, getChapter } from '@/lib/curriculum';
import { renderMarkdown } from '@/lib/markdown';
import { ChapterContent } from '@/components/ChapterContent';
import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';
import { AdSlot } from '@/components/AdSlot';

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

  const html = await renderMarkdown(ch.contentFile);

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Header */}
      <header className="no-print sticky top-0 z-10 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 px-6 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {stdId.replace('std', 'Std ')} / {subjId.toUpperCase()}
          </span>
          <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate leading-tight">
            {ch.title}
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
          <div className="flex justify-center gap-8 px-9">
            <div className="w-full max-w-[720px] min-w-0">
              <ChapterContent html={html} />
            </div>
            <aside className="hidden xl:flex flex-col items-start pt-1 no-print flex-shrink-0">
              <AdSlot size="rectangle" className="sticky top-8" />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
