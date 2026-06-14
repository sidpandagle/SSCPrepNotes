import type { FigureBlock as T } from '@/lib/content-schema';

export function FigureBlock({ block }: { block: T }) {
  return (
    <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 my-5 bg-gray-50 dark:bg-gray-900 text-center">
      <div className="text-3xl mb-2">🖼️</div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
        Figure {block.num}
      </div>
      <p className="text-sm italic text-gray-500 dark:text-gray-400 mb-3">{block.caption}</p>
      <div className="text-[10px] font-bold uppercase tracking-wider text-orange-500 mb-1">AI Image Prompt</div>
      <p className="text-xs text-gray-700 dark:text-gray-300 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-md px-3 py-2 text-left leading-relaxed">
        {block.prompt}
      </p>
    </div>
  );
}
