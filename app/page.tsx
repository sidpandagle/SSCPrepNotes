import Link from 'next/link';
import { CURRICULUM } from '@/lib/curriculum';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';
import { AdSlot } from '@/components/AdSlot';

export default function LibraryPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between no-print">
        <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">SSCPrepNotes</h1>
        <div className="flex items-center gap-3">
          <SearchBar />
          <ThemeToggle />
        </div>
      </header>

      {/* Library grid */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Select a chapter to start studying.</p>

        <div className="flex justify-center mb-8 no-print">
          <AdSlot size="leaderboard" />
        </div>

        {CURRICULUM.map(std => (
          <section key={std.id} className="mb-12">
            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-gray-100">{std.label}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {std.subjects.map(subj => (
                <div key={subj.id} className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 dark:bg-gray-900 px-5 py-3 border-b border-gray-200 dark:border-gray-800">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{subj.label}</h3>
                  </div>
                  <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                    {subj.chapters.map(ch => (
                      <li key={ch.id}>
                        {ch.contentFile ? (
                          <Link
                            href={`/${std.id}/${subj.id}/${ch.id}`}
                            className="flex items-center px-5 py-3 hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors group"
                          >
                            <span className="text-xs font-mono text-gray-400 w-8 flex-shrink-0">{ch.num}</span>
                            <span className="text-sm text-gray-800 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-blue-300">{ch.title}</span>
                          </Link>
                        ) : (
                          <div className="flex items-center px-5 py-3">
                            <span className="text-xs font-mono text-gray-300 dark:text-gray-600 w-8 flex-shrink-0">{ch.num}</span>
                            <span className="text-sm text-gray-400 dark:text-gray-600">{ch.title}</span>
                            <span className="ml-auto text-xs bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 px-2 py-0.5 rounded">Coming Soon</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
