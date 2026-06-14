import { Inline } from '@/components/Inline';
import type { ScientistBlock as T } from '@/lib/content-schema';

export function ScientistBlock({ block }: { block: T }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-6 py-5 my-5 flex gap-4 items-start">
      <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-2xl flex-shrink-0">
        {block.emoji}
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-0.5">{block.name}</h4>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{block.years}</p>
        <p className="text-sm text-gray-700 dark:text-gray-300"><Inline text={block.body} /></p>
      </div>
    </div>
  );
}
