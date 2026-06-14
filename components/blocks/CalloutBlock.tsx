import { Inline } from '@/components/Inline';
import type { CalloutBlock as T, CalloutVariant } from '@/lib/content-schema';

const STYLES: Record<CalloutVariant, { wrapper: string; title: string; icon: string }> = {
  important: { wrapper: 'bg-orange-50 dark:bg-orange-900/20 border-orange-400',   title: 'text-orange-700 dark:text-orange-300',  icon: '⚠️' },
  info:      { wrapper: 'bg-blue-50 dark:bg-blue-900/20 border-blue-400',          title: 'text-blue-700 dark:text-blue-300',       icon: 'ℹ️' },
  tip:       { wrapper: 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-400',           title: 'text-cyan-700 dark:text-cyan-300',       icon: '💡' },
  note:      { wrapper: 'bg-gray-50 dark:bg-gray-800 border-gray-400',              title: 'text-gray-600 dark:text-gray-400',       icon: '📝' },
  summary:   { wrapper: 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-400',    title: 'text-indigo-700 dark:text-indigo-300',  icon: '📋' },
  example:   { wrapper: 'bg-green-50 dark:bg-green-900/20 border-green-400',        title: 'text-green-700 dark:text-green-300',    icon: '✅' },
  question:  { wrapper: 'bg-purple-50 dark:bg-purple-900/20 border-purple-400',    title: 'text-purple-700 dark:text-purple-300',  icon: '❓' },
};

export function CalloutBlock({ block }: { block: T }) {
  const { wrapper, title, icon } = STYLES[block.variant];
  return (
    <div className={`rounded-lg px-5 py-4 my-4 border-l-4 text-sm ${wrapper}`}>
      <div className={`font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1 ${title}`}>
        <span>{icon}</span>{block.title}
      </div>
      <div className="text-gray-800 dark:text-gray-200"><Inline text={block.body} /></div>
    </div>
  );
}
