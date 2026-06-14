import { Inline } from '@/components/Inline';
import type { ExerciseBlock as T } from '@/lib/content-schema';

export function ExerciseBlock({ block }: { block: T }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-5 py-4 my-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
        {block.num}
      </div>
      <p className="text-sm text-gray-800 dark:text-gray-200"><Inline text={block.question} /></p>
    </div>
  );
}
