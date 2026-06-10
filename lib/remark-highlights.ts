import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Text, Html, Parent } from 'mdast';

const remarkHighlights: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, 'text', (node: Text, index: number | undefined, parent: Parent | null) => {
      if (index === undefined || !parent || !node.value.includes('==')) return;

      const parts = node.value.split(/(==.+?==)/g);
      if (parts.length === 1) return;

      const newNodes = parts
        .filter(p => p !== '')
        .map(part => {
          const m = part.match(/^==(.+?)==$/);
          if (m) {
            return { type: 'html', value: `<mark class="term">${m[1]}</mark>` } as Html;
          }
          return { type: 'text', value: part } as Text;
        });

      (parent.children as (Text | Html)[]).splice(index, 1, ...newNodes);
    });
  };
};

export default remarkHighlights;
