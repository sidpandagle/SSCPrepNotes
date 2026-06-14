import { Inline } from '@/components/Inline';
import type { SolvedExampleBlock as T } from '@/lib/content-schema';

export function SolvedExampleBlock({ block }: { block: T }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden my-4">
      <div className="bg-green-50 dark:bg-green-900/30 px-5 py-2.5 font-bold text-xs text-green-800 dark:text-green-300 uppercase tracking-wider border-b border-green-200 dark:border-green-800 flex items-center gap-2">
        ✏️ {block.title ?? 'Solved Example'}
      </div>
      <div className="px-5 py-4 text-sm">
        <p className="mb-3 text-gray-800 dark:text-gray-200"><Inline text={block.question} /></p>

        {block.given && block.given.length > 0 && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-300 dark:border-yellow-700 rounded-md px-4 py-3 text-xs mb-4">
            <div className="font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">Given</div>
            {block.given.map((kv, i) => (
              <div key={i}><span className="font-medium">{kv.key}:</span> {kv.value}</div>
            ))}
          </div>
        )}

        <div className="space-y-2">
          {block.steps.map((step, i) => (
            <div key={i}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {step.label}
              </div>
              <div><Inline text={step.content} /></div>
            </div>
          ))}
        </div>

        <div className="mt-3">
          <span className="inline-block bg-green-800 dark:bg-green-700 text-white rounded px-3 py-1 text-xs font-bold">
            ∴ {block.answer}
          </span>
        </div>
      </div>
    </div>
  );
}
