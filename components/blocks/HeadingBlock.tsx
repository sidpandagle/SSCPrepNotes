import type { HeadingBlock as T } from '@/lib/content-schema';

export function HeadingBlock({ block }: { block: T }) {
  if (block.level === 2) {
    return (
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-10 mb-4 pb-2 border-b-2 border-indigo-100 dark:border-indigo-900">
        {block.text}
      </h2>
    );
  }
  return (
    <h3 className="text-base font-bold text-indigo-600 dark:text-indigo-400 mt-6 mb-2">
      {block.text}
    </h3>
  );
}
