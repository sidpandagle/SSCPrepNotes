'use client';

import { useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import type { SearchEntry } from '@/lib/search-index';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [open, setOpen] = useState(false);
  const indexRef = useRef<SearchEntry[] | null>(null);

  const loadIndex = useCallback(async () => {
    if (indexRef.current) return;
    const res = await fetch('/search-index.json');
    indexRef.current = await res.json();
  }, []);

  const search = useCallback(async (value: string) => {
    setQuery(value);
    if (!value.trim()) { setResults([]); setOpen(false); return; }
    await loadIndex();
    const q = value.toLowerCase();
    const matches = (indexRef.current ?? []).filter(
      e => e.title.toLowerCase().includes(q) || e.text.toLowerCase().includes(q)
    ).slice(0, 8);
    setResults(matches);
    setOpen(true);
  }, [loadIndex]);

  return (
    <div className="relative no-print">
      <input
        type="search"
        placeholder="Search chapters…"
        value={query}
        onChange={e => search(e.target.value)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="w-48 md:w-64 px-3 py-1.5 text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Search chapters"
      />
      {open && results.length > 0 && (
        <ul className="absolute top-full mt-1 right-0 w-80 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-50 overflow-hidden">
          {results.map(r => (
            <li key={r.id}>
              <Link
                href={`/${r.stdId}/${r.subjId}/${r.chapterId}`}
                onMouseDown={e => e.preventDefault()}
                className="flex flex-col px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{r.title}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{r.stdId.replace('std', 'Std ')} — {r.subjId.toUpperCase()}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
