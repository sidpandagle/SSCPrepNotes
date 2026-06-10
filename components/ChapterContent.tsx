'use client';

interface ChapterContentProps {
  html: string;
}

export function ChapterContent({ html }: ChapterContentProps) {
  return (
    <div
      className="prose prose-slate max-w-none
        prose-headings:font-semibold prose-headings:tracking-tight
        prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2
        prose-strong:text-gray-900 dark:prose-strong:text-gray-100
        prose-code:text-sm prose-code:bg-gray-100 dark:prose-code:bg-gray-800
        prose-code:px-1 prose-code:rounded
        prose-code:before:content-none prose-code:after:content-none
        dark:prose-invert"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
