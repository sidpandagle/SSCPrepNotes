import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Text, Html, Parent, Node } from 'mdast';

const remarkHighlights: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, (node: Node) => {
      if (!('children' in node)) return;
      processHighlights(node as Parent);
    });
  };
};

// Finds == pairs across sibling nodes and wraps content in <mark class="term">.
// Handles patterns like:
//   text("==plain==")            → single-node complete match
//   text("=="), [inlines], text("==")     → boundary nodes are exactly "=="
//   text("=="), [inlines], text("text==") → closing == at end of node
//   text("text=="), [inlines], text("==") → opening == at end of node
function processHighlights(parent: Parent) {
  const children = parent.children as Node[];
  let i = 0;

  while (i < children.length) {
    const child = children[i];
    if (child.type !== 'text') { i++; continue; }

    const textNode = child as Text;
    const openPos = textNode.value.indexOf('==');
    if (openPos === -1) { i++; continue; }

    // Check if there's a closing == later in the same text node
    const afterOpen = textNode.value.indexOf('==', openPos + 2);
    if (afterOpen !== -1) {
      // Complete ==content== inside a single text node
      const before = textNode.value.slice(0, openPos);
      const inner = textNode.value.slice(openPos + 2, afterOpen);
      const after = textNode.value.slice(afterOpen + 2);
      const replacement: Node[] = [];
      if (before) replacement.push({ type: 'text', value: before } as Text);
      replacement.push({ type: 'html', value: `<mark class="term">${inner}</mark>` } as Html);
      if (after) replacement.push({ type: 'text', value: after } as Text);
      children.splice(i, 1, ...replacement);
      // Don't advance i — re-process from same position to catch chained patterns
      continue;
    }

    // Opening == found with no closing in same node — search forward in siblings
    let found = false;
    for (let j = i + 1; j < children.length; j++) {
      if (children[j].type !== 'text') continue;
      const closeNode = children[j] as Text;
      const closePos = closeNode.value.indexOf('==');
      if (closePos === -1) continue;

      // Found the closing marker
      const textBefore = textNode.value.slice(0, openPos);
      const textInsideFromOpen = textNode.value.slice(openPos + 2);
      const innerNodes = children.slice(i + 1, j);
      const textInsideToClose = closeNode.value.slice(0, closePos);
      const textAfterClose = closeNode.value.slice(closePos + 2);

      const replacement: Node[] = [];
      if (textBefore) replacement.push({ type: 'text', value: textBefore } as Text);
      replacement.push({ type: 'html', value: '<mark class="term">' } as Html);
      if (textInsideFromOpen) replacement.push({ type: 'text', value: textInsideFromOpen } as Text);
      replacement.push(...innerNodes);
      if (textInsideToClose) replacement.push({ type: 'text', value: textInsideToClose } as Text);
      replacement.push({ type: 'html', value: '</mark>' } as Html);
      if (textAfterClose) replacement.push({ type: 'text', value: textAfterClose } as Text);

      children.splice(i, j - i + 1, ...replacement);
      found = true;
      break;
    }

    if (!found) i++;
  }
}

export default remarkHighlights;
