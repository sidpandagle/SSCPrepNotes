import { Inline } from '@/components/Inline';
import type { TableBlock as T } from '@/lib/content-schema';

export function TableBlock({ block }: { block: T }) {
  return (
    <div className="my-4 overflow-x-auto">
      {block.caption && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 italic">{block.caption}</p>
      )}
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {block.headers.map((h, i) => (
              <th key={i} className="bg-indigo-600 text-white px-3 py-2 text-left font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? 'bg-gray-50 dark:bg-gray-800/50' : ''}>
              {row.map((cell, ci) => (
                <td key={ci} className="px-3 py-2 border-b border-gray-200 dark:border-gray-700"><Inline text={cell} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
