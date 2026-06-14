import katex from 'katex';
import type { FormulaBlock as T } from '@/lib/content-schema';

export function FormulaBlock({ block }: { block: T }) {
  const html = katex.renderToString(block.latex, { displayMode: true, throwOnError: false });
  return (
    <div className="bg-[#1e2a3a] text-[#e8eaf6] rounded-lg px-6 py-5 my-4 overflow-x-auto text-center">
      <div className="text-[11px] uppercase tracking-widest text-[#90caf9] mb-2">{block.label}</div>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
