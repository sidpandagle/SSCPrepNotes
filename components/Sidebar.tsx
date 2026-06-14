'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Standard } from '@/lib/curriculum';

interface SidebarProps {
  curriculum: Standard[];
  stdId: string;
  subjId: string;
  currentChapterId: string;
}

export function Sidebar({ curriculum, stdId, subjId, currentChapterId }: SidebarProps) {
  const [open, setOpen] = useState(false);

  const std = curriculum.find(s => s.id === stdId);

  const nav = (
    <nav className="w-64 flex-shrink-0 overflow-y-auto flex flex-col border-r border-gray-100 dark:border-gray-800">
      {/* Sidebar header */}
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/icon.svg" alt="" width={24} height={24} className="rounded-md" />
          <span className="text-sm font-bold text-gray-900 dark:text-gray-100 tracking-tight">
            PrepNotes
          </span>
        </Link>
        <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
          {std?.label}
        </p>
      </div>

      {/* Chapter groups */}
      <div className="flex-1 overflow-y-auto py-3">
        {std?.subjects.map(subj => (
          <div key={subj.id} className="px-3 mb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-600 px-2 mb-1.5">
              {subj.label}
            </p>
            <ul className="space-y-0.5">
              {subj.chapters.map(ch => {
                const isActive = ch.id === currentChapterId && subj.id === subjId;
                return (
                  <li key={ch.id}>
                    {ch.contentFile ? (
                      <Link
                        href={`/${stdId}/${subj.id}/${ch.id}`}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg transition-colors text-sm ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-950'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                        }`}
                      >
                        <span className={`font-mono text-[11px] w-5 flex-shrink-0 ${
                          isActive ? 'text-indigo-500' : 'text-gray-300 dark:text-gray-600'
                        }`}>
                          {ch.num}
                        </span>
                        <span className={`flex-1 leading-tight ${
                          isActive
                            ? 'text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {ch.title}
                        </span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                        )}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-not-allowed">
                        <span className="font-mono text-[11px] w-5 flex-shrink-0 text-gray-200 dark:text-gray-700">
                          {ch.num}
                        </span>
                        <span className="flex-1 text-gray-300 dark:text-gray-600 text-sm leading-tight">
                          {ch.title}
                        </span>
                        <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 px-1.5 py-0.5 rounded">
                          Soon
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="no-print md:hidden fixed top-4 left-4 z-30 p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md shadow"
        onClick={() => setOpen(true)}
        aria-label="Open sidebar"
      >
        ☰
      </button>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-20 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-y-0 left-0 bg-white dark:bg-gray-950 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100"
              onClick={() => setOpen(false)}
              aria-label="Close sidebar"
            >
              ✕
            </button>
            {nav}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        {nav}
      </div>
    </>
  );
}
