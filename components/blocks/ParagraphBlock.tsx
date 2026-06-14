import { Inline } from '@/components/Inline';
import type { ParagraphBlock as T } from '@/lib/content-schema';

export function ParagraphBlock({ block }: { block: T }) {
  return (
    <p className="mb-3 text-gray-800 dark:text-gray-200 leading-relaxed">
      <Inline text={block.text} />
    </p>
  );
}
