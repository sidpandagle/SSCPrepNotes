import { visit } from 'unist-util-visit';
import type { Plugin } from 'unified';
import type { Root, Element, Text } from 'hast';
import fs from 'fs';
import path from 'path';

const rehypeFigures: Plugin<[], Root> = () => {
  return (tree) => {
    visit(tree, 'element', (node: Element, index, parent) => {
      if (node.tagName !== 'blockquote' || index === undefined || !parent) return;

      const firstP = node.children.find(
        (c): c is Element => c.type === 'element' && c.tagName === 'p'
      );
      if (!firstP) return;

      const strong = firstP.children.find(
        (c): c is Element => c.type === 'element' && c.tagName === 'strong'
      );
      if (!strong) return;

      const strongText = strong.children.find((c): c is Text => c.type === 'text');
      if (!strongText) return;

      const figMatch = strongText.value.match(/^Figure (\d+)\.(\d+)$/);
      if (!figMatch) return;

      const chNum = figMatch[1].padStart(2, '0');
      const figNum = figMatch[2];

      // Collect caption from text nodes after the strong element
      const captionParts: string[] = [];
      let pastStrong = false;
      for (const child of firstP.children) {
        if (child === strong) { pastStrong = true; continue; }
        if (pastStrong && child.type === 'text') captionParts.push((child as Text).value);
      }
      const caption = captionParts.join('').replace(/^\s*—\s*/, '').trim();

      const imgFilename = `ch${chNum}-fig${figNum}.jpg`;
      const imgPath = path.join(process.cwd(), 'public', 'figures', imgFilename);
      const imgExists = fs.existsSync(imgPath);

      const captionEl: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['figure-caption'] },
        children: [
          {
            type: 'element',
            tagName: 'strong',
            properties: {},
            children: [{ type: 'text', value: `Figure ${figMatch[1]}.${figMatch[2]}` }],
          },
          { type: 'text', value: ` — ${caption}` },
        ],
      };

      const figureChildren: Element['children'] = [];
      if (imgExists) {
        figureChildren.push({
          type: 'element',
          tagName: 'img',
          properties: { src: `/figures/${imgFilename}`, alt: `Figure ${figMatch[1]}.${figMatch[2]}` },
          children: [],
        } as Element);
      }
      figureChildren.push(captionEl);

      const figureBlock: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['figure-block'] },
        children: figureChildren,
      };

      (parent.children as Element['children'])[index] = figureBlock;
    });
  };
};

export default rehypeFigures;
