import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Element, Text } from 'hast';

const CALLOUT_TYPES = new Set([
  'note', 'tip', 'abstract', 'question', 'info', 'warning', 'example', 'important',
]);

const CALLOUT_ICONS: Record<string, string> = {
  note: '📝',
  tip: '💡',
  abstract: '📋',
  question: '❓',
  info: '🧑‍🔬',
  warning: '⚠️',
  example: '🔬',
  important: '📌',
};

const rehypeObsidianCallouts: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, 'element', (node: Element) => {
      if (node.tagName !== 'blockquote') return;

      const firstP = node.children.find(
        (c): c is Element => c.type === 'element' && c.tagName === 'p'
      );
      if (!firstP) return;

      const firstText = firstP.children.find((c): c is Text => c.type === 'text');
      if (!firstText) return;

      const match = firstText.value.match(/^\[!(\w+)\](?:[ \t]+(.*))?/);
      if (!match) return;

      const calloutType = match[1].toLowerCase();
      if (!CALLOUT_TYPES.has(calloutType)) return;

      const title = match[2]?.trim() ||
        calloutType.charAt(0).toUpperCase() + calloutType.slice(1);

      const remaining = firstText.value.slice(match[0].length).replace(/^\n/, '');
      if (remaining) {
        firstText.value = remaining;
      } else {
        // Remove only the matched text node, not the whole paragraph
        firstP.children = firstP.children.filter(c => c !== firstText);
        if (firstP.children.length === 0) {
          node.children = node.children.filter(c => c !== firstP);
        }
      }

      const iconEl: Element = {
        type: 'element',
        tagName: 'span',
        properties: { className: ['callout-icon'] },
        children: [{ type: 'text', value: CALLOUT_ICONS[calloutType] ?? '📌' }],
      };

      const headerEl: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout-header'] },
        children: [iconEl, { type: 'text', value: ' ' + title }],
      };

      const bodyEl: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout-body'] },
        children: [...node.children],
      };

      node.tagName = 'div';
      node.properties = { className: ['callout', `callout-${calloutType}`] };
      node.children = [headerEl, bodyEl];
    });
  };
};

export default rehypeObsidianCallouts;
