# Content Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic markdown rendering with a clean Notion/Linear-style reading experience — rich callout cards with icons, Inter typography, styled figure blocks, inline term highlights, and a redesigned sidebar.

**Architecture:** Keep all markdown files unchanged. Extend the existing unified/remark/rehype pipeline with two new plugins (rehype-figures, remark-highlights) and update the existing callout plugin. All visual changes live in CSS and component files.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS + @tailwindcss/typography, unified/remark/rehype, Jest + ts-jest

---

### Task 1: Extend rehype-obsidian-callouts — icons, body wrapper, new types

**Files:**
- Modify: `lib/rehype-obsidian-callouts.ts`
- Modify: `__tests__/rehype-obsidian-callouts.test.ts`

- [ ] **Step 1: Update existing tests to match new output structure**

The plugin currently outputs `callout-title`; it will now output `callout-header` + `callout-body`. Update `__tests__/rehype-obsidian-callouts.test.ts`:

```ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeObsidianCallouts from '@/lib/rehype-obsidian-callouts';

async function process(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeObsidianCallouts)
    .use(rehypeStringify)
    .process(markdown);
  return String(result);
}

describe('rehypeObsidianCallouts', () => {
  it('transforms [!note] blockquote into callout div', async () => {
    const html = await process('> [!note] My Note\n> Content here');
    expect(html).toContain('class="callout callout-note"');
    expect(html).toContain('class="callout-header"');
    expect(html).toContain('class="callout-body"');
    expect(html).toContain('My Note');
    expect(html).not.toContain('<blockquote');
  });

  it('injects correct icon for each type', async () => {
    const cases: [string, string][] = [
      ['note', '📝'], ['tip', '💡'], ['abstract', '📋'],
      ['question', '❓'], ['info', '🧑‍🔬'], ['warning', '⚠️'],
      ['example', '🔬'], ['important', '📌'],
    ];
    for (const [type, icon] of cases) {
      const html = await process(`> [!${type}] Title\n> Body`);
      expect(html).toContain(`callout-${type}`);
      expect(html).toContain(icon);
    }
  });

  it('transforms [!tip] callout', async () => {
    const html = await process('> [!tip] Use of ICT\n> Collect videos');
    expect(html).toContain('callout-tip');
    expect(html).toContain('Use of ICT');
  });

  it('transforms [!abstract] with no title (uses type as title)', async () => {
    const html = await process('> [!abstract]\n> Topics covered here');
    expect(html).toContain('callout-abstract');
    expect(html).toContain('Abstract');
  });

  it('leaves regular blockquotes unchanged', async () => {
    const html = await process('> This is a regular blockquote');
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain('callout');
  });

  it('transforms [!question] callout', async () => {
    const html = await process('> [!question] Can you recall?\n> What is gravity?');
    expect(html).toContain('callout-question');
    expect(html).toContain('Can you recall?');
  });

  it('transforms [!example] callout (previously unsupported)', async () => {
    const html = await process('> [!example] Try This\n> Rotate the stone');
    expect(html).toContain('callout-example');
    expect(html).toContain('🔬');
    expect(html).not.toContain('<blockquote');
  });

  it('transforms [!important] callout (previously unsupported)', async () => {
    const html = await process('> [!important] Definition\n> Centripetal force');
    expect(html).toContain('callout-important');
    expect(html).toContain('📌');
    expect(html).not.toContain('<blockquote');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```
npx jest __tests__/rehype-obsidian-callouts.test.ts --no-coverage
```

Expected: multiple failures — `callout-header`, `callout-body`, `example`, `important` not found.

- [ ] **Step 3: Rewrite lib/rehype-obsidian-callouts.ts**

```ts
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
        node.children = node.children.filter(c => c !== firstP);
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
```

- [ ] **Step 4: Run tests to verify they pass**

```
npx jest __tests__/rehype-obsidian-callouts.test.ts --no-coverage
```

Expected: all 8 tests pass.

- [ ] **Step 5: Commit**

```
git add lib/rehype-obsidian-callouts.ts __tests__/rehype-obsidian-callouts.test.ts
git commit -m "feat: extend callout plugin with icons, body wrapper, example+important types"
```

---

### Task 2: New rehype-figures plugin

**Files:**
- Create: `lib/rehype-figures.ts`
- Create: `__tests__/rehype-figures.test.ts`

- [ ] **Step 1: Write the failing test**

Create `__tests__/rehype-figures.test.ts`:

```ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeFigures from '@/lib/rehype-figures';

async function process(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeFigures)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return String(result);
}

describe('rehypeFigures', () => {
  it('converts figure blockquote to figure-block div', async () => {
    const html = await process('> **Figure 1.1** — Gravitational force diagram');
    expect(html).toContain('class="figure-block"');
    expect(html).toContain('class="figure-caption"');
    expect(html).toContain('Figure 1.1');
    expect(html).toContain('Gravitational force diagram');
    expect(html).not.toContain('<blockquote');
  });

  it('renders caption-only when no image file exists', async () => {
    const html = await process('> **Figure 99.99** — A non-existent figure');
    expect(html).toContain('figure-block');
    expect(html).not.toContain('<img');
    expect(html).toContain('Figure 99.99');
  });

  it('leaves regular blockquotes unchanged', async () => {
    const html = await process('> Just a regular quote');
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain('figure-block');
  });

  it('leaves bold-text blockquotes that are not Figure refs unchanged', async () => {
    const html = await process('> **Note** — something important');
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain('figure-block');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npx jest __tests__/rehype-figures.test.ts --no-coverage
```

Expected: FAIL — `Cannot find module '@/lib/rehype-figures'`

- [ ] **Step 3: Create lib/rehype-figures.ts**

```ts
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
```

- [ ] **Step 4: Run tests to verify they pass**

```
npx jest __tests__/rehype-figures.test.ts --no-coverage
```

Expected: all 4 tests pass.

- [ ] **Step 5: Commit**

```
git add lib/rehype-figures.ts __tests__/rehype-figures.test.ts
git commit -m "feat: add rehype-figures plugin for styled figure blocks"
```

---

### Task 3: New remark-highlights plugin

**Files:**
- Create: `lib/remark-highlights.ts`
- Create: `__tests__/remark-highlights.test.ts`

- [ ] **Step 1: Write the failing test**

Create `__tests__/remark-highlights.test.ts`:

```ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import remarkHighlights from '@/lib/remark-highlights';

async function process(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkHighlights)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return String(result);
}

describe('remarkHighlights', () => {
  it('converts ==term== to <mark class="term">', async () => {
    const html = await process('The ==gravitational force== is universal.');
    expect(html).toContain('<mark class="term">gravitational force</mark>');
    expect(html).not.toContain('==');
  });

  it('handles multiple highlights in one paragraph', async () => {
    const html = await process('Both ==centripetal== and ==gravitational== forces act here.');
    expect(html).toContain('<mark class="term">centripetal</mark>');
    expect(html).toContain('<mark class="term">gravitational</mark>');
  });

  it('leaves text without == unchanged', async () => {
    const html = await process('No highlights here.');
    expect(html).not.toContain('mark');
    expect(html).toContain('No highlights here.');
  });

  it('preserves surrounding text', async () => {
    const html = await process('This is ==important== now.');
    expect(html).toContain('This is ');
    expect(html).toContain('<mark class="term">important</mark>');
    expect(html).toContain(' now.');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```
npx jest __tests__/remark-highlights.test.ts --no-coverage
```

Expected: FAIL — `Cannot find module '@/lib/remark-highlights'`

- [ ] **Step 3: Create lib/remark-highlights.ts**

```ts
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
```

- [ ] **Step 4: Run tests to verify they pass**

```
npx jest __tests__/remark-highlights.test.ts --no-coverage
```

Expected: all 4 tests pass.

- [ ] **Step 5: Commit**

```
git add lib/remark-highlights.ts __tests__/remark-highlights.test.ts
git commit -m "feat: add remark-highlights plugin for ==term== inline highlights"
```

---

### Task 4: Wire new plugins into markdown.ts

**Files:**
- Modify: `lib/markdown.ts`

- [ ] **Step 1: Update lib/markdown.ts to use all three plugins**

```ts
import fs from 'fs/promises';
import path from 'path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import rehypeObsidianCallouts from './rehype-obsidian-callouts';
import rehypeFigures from './rehype-figures';
import remarkHighlights from './remark-highlights';

const DEFAULT_MARKDOWN_DIR = path.join(process.cwd(), 'markdown');

export async function renderMarkdown(
  mdFile: string,
  markdownDir: string = DEFAULT_MARKDOWN_DIR
): Promise<string> {
  const filePath = path.join(markdownDir, mdFile);
  const source = await fs.readFile(filePath, 'utf-8');

  const result = await unified()
    .use(remarkParse)
    .use(remarkHighlights)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeObsidianCallouts)
    .use(rehypeFigures)
    .use(rehypeKatex)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(source);

  return String(result);
}
```

- [ ] **Step 2: Run all tests to verify nothing is broken**

```
npx jest --no-coverage
```

Expected: all existing tests pass (the markdown.test.ts and curriculum.test.ts suite still green).

- [ ] **Step 3: Commit**

```
git add lib/markdown.ts
git commit -m "feat: wire rehype-figures and remark-highlights into markdown pipeline"
```

---

### Task 5: CSS overhaul — callout cards, figure blocks, term highlights, typography

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Replace app/globals.css entirely**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ── Callout cards ──────────────────────────────── */
.callout {
  border-radius: 10px;
  border: 1px solid;
  margin: 20px 0;
  overflow: hidden;
}
.callout-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.7px;
}
.callout-icon {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}
.callout-body {
  padding: 12px 14px 14px;
  font-size: 14px;
  line-height: 1.75;
  color: #374151;
}
.callout-body ul,
.callout-body ol {
  padding-left: 18px;
}
.callout-body li {
  margin-bottom: 4px;
}

/* Per-type colors */
.callout-note     { border-color: #bae6fd; background: #f0f9ff; }
.callout-note     .callout-header { background: #e0f2fe; color: #0c4a6e; }

.callout-tip      { border-color: #a7f3d0; background: #f0fdf4; }
.callout-tip      .callout-header { background: #d1fae5; color: #065f46; }

.callout-abstract { border-color: #ddd6fe; background: #faf5ff; }
.callout-abstract .callout-header { background: #ede9fe; color: #6d28d9; }

.callout-question { border-color: #fde68a; background: #fffbeb; }
.callout-question .callout-header { background: #fef3c7; color: #92400e; }

.callout-info     { border-color: #bae6fd; background: #f0f9ff; }
.callout-info     .callout-header { background: #e0f2fe; color: #0c4a6e; }

.callout-warning  { border-color: #fed7aa; background: #fff7ed; }
.callout-warning  .callout-header { background: #ffedd5; color: #9a3412; }

.callout-example  { border-color: #d1d5db; background: #f9fafb; }
.callout-example  .callout-header { background: #f3f4f6; color: #374151; }

.callout-important { border-color: #fca5a5; background: #fff7f7; }
.callout-important .callout-header { background: #fee2e2; color: #991b1b; }

/* ── Figure blocks ──────────────────────────────── */
.figure-block {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  margin: 20px 0;
}
.figure-block img {
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  display: block;
}
.figure-caption {
  padding: 10px 14px;
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
  border-top: 1px solid #e2e8f0;
  background: #fff;
}
.figure-caption strong {
  color: #374151;
}

/* ── Inline term highlights ─────────────────────── */
mark.term {
  background: #ede9fe;
  color: #5b21b6;
  padding: 1px 5px;
  border-radius: 4px;
  font-weight: 600;
  font-style: normal;
}

/* ── Prose typography overrides ─────────────────── */
.prose h2 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #111827;
  padding-bottom: 8px;
  border-bottom: 2px solid #f3f4f6;
  margin-top: 2.25rem;
  margin-bottom: 0.875rem;
  display: flex;
  align-items: center;
  gap: 8px;
}
.prose p {
  color: #374151;
  line-height: 1.8;
  font-size: 15px;
}
.prose li {
  color: #374151;
  font-size: 14px;
}

/* ── Dark mode callout overrides ────────────────── */
.dark .callout-body { color: #d1d5db; }
.dark .callout-note     { border-color: #1e40af; background: #0f172a; }
.dark .callout-note     .callout-header { background: #1e3a5f; color: #93c5fd; }
.dark .callout-tip      { border-color: #065f46; background: #022c22; }
.dark .callout-tip      .callout-header { background: #064e3b; color: #6ee7b7; }
.dark .callout-abstract { border-color: #4c1d95; background: #1e1b4b; }
.dark .callout-abstract .callout-header { background: #2e1065; color: #c4b5fd; }
.dark .callout-question { border-color: #92400e; background: #1c1200; }
.dark .callout-question .callout-header { background: #78350f; color: #fcd34d; }
.dark .callout-info     { border-color: #1e40af; background: #0f172a; }
.dark .callout-info     .callout-header { background: #1e3a5f; color: #93c5fd; }
.dark .callout-warning  { border-color: #9a3412; background: #1c0a00; }
.dark .callout-warning  .callout-header { background: #7c2d12; color: #fdba74; }
.dark .callout-example  { border-color: #374151; background: #111827; }
.dark .callout-example  .callout-header { background: #1f2937; color: #9ca3af; }
.dark .callout-important { border-color: #991b1b; background: #1c0000; }
.dark .callout-important .callout-header { background: #7f1d1d; color: #fca5a5; }
.dark .figure-block { border-color: #374151; background: #111827; }
.dark .figure-caption { background: #1f2937; color: #9ca3af; border-color: #374151; }
.dark mark.term { background: #2e1065; color: #c4b5fd; }
```

- [ ] **Step 2: Run the full test suite to verify no regressions**

```
npx jest --no-coverage
```

Expected: all tests still pass (CSS changes don't affect plugin tests).

- [ ] **Step 3: Commit**

```
git add app/globals.css
git commit -m "feat: overhaul CSS with callout cards, figure blocks, term highlights"
```

---

### Task 6: Switch Inter to CSS variable for Tailwind integration

**Files:**
- Modify: `app/layout.tsx`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Update app/layout.tsx to use variable mode**

```tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import 'katex/dist/katex.min.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'SSCPrepNotes',
  description: 'SSC exam preparation notes for Std 10 and Std 12',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Update tailwind.config.ts to use Inter variable**

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
```

- [ ] **Step 3: Commit**

```
git add app/layout.tsx tailwind.config.ts
git commit -m "feat: switch Inter to CSS variable for Tailwind font-sans integration"
```

---

### Task 7: Update ChapterContent prose classes

**Files:**
- Modify: `components/ChapterContent.tsx`

- [ ] **Step 1: Update components/ChapterContent.tsx**

```tsx
'use client';

interface ChapterContentProps {
  html: string;
}

export function ChapterContent({ html }: ChapterContentProps) {
  return (
    <div
      className="prose prose-slate max-w-none
        prose-headings:font-semibold prose-headings:tracking-tight
        prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2
        prose-strong:text-gray-900 dark:prose-strong:text-gray-100
        prose-code:text-sm prose-code:bg-gray-100 dark:prose-code:bg-gray-800
        prose-code:px-1 prose-code:rounded
        prose-code:before:content-none prose-code:after:content-none
        dark:prose-invert"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
```

- [ ] **Step 2: Commit**

```
git add components/ChapterContent.tsx
git commit -m "feat: update ChapterContent prose classes for redesigned typography"
```

---

### Task 8: Redesign Sidebar

**Files:**
- Modify: `components/Sidebar.tsx`

- [ ] **Step 1: Replace components/Sidebar.tsx**

```tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Standard } from '@/lib/curriculum';

interface SidebarProps {
  curriculum: Standard[];
  stdId: string;
  subjId: string;
  currentChapterId: string;
}

export function Sidebar({ curriculum, stdId, subjId, currentChapterId }: SidebarProps) {
  const [open, setOpen] = useState(false);

  const std = curriculum.find(s => s.id === stdId);

  const nav = (
    <nav className="w-64 flex-shrink-0 overflow-y-auto flex flex-col border-r border-gray-100 dark:border-gray-800">
      {/* Sidebar header */}
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
        <Link href="/" className="text-sm font-bold text-gray-900 dark:text-gray-100 tracking-tight">
          SSCPrepNotes
        </Link>
        <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
          {std?.label}
        </p>
      </div>

      {/* Chapter groups */}
      <div className="flex-1 overflow-y-auto py-3">
        {std?.subjects.map(subj => (
          <div key={subj.id} className="px-3 mb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-600 px-2 mb-1.5">
              {subj.label}
            </p>
            <ul className="space-y-0.5">
              {subj.chapters.map(ch => {
                const isActive = ch.id === currentChapterId && subj.id === subjId;
                return (
                  <li key={ch.id}>
                    {ch.mdFile ? (
                      <Link
                        href={`/${stdId}/${subj.id}/${ch.id}`}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg transition-colors text-sm ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-950'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                        }`}
                      >
                        <span className={`font-mono text-[11px] w-5 flex-shrink-0 ${
                          isActive ? 'text-indigo-500' : 'text-gray-300 dark:text-gray-600'
                        }`}>
                          {ch.num}
                        </span>
                        <span className={`flex-1 leading-tight ${
                          isActive
                            ? 'text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {ch.title}
                        </span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                        )}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-not-allowed">
                        <span className="font-mono text-[11px] w-5 flex-shrink-0 text-gray-200 dark:text-gray-700">
                          {ch.num}
                        </span>
                        <span className="flex-1 text-gray-300 dark:text-gray-600 text-sm leading-tight">
                          {ch.title}
                        </span>
                        <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 px-1.5 py-0.5 rounded">
                          Soon
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="no-print md:hidden fixed top-4 left-4 z-30 p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md shadow"
        onClick={() => setOpen(true)}
        aria-label="Open sidebar"
      >
        ☰
      </button>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-20 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-y-0 left-0 bg-white dark:bg-gray-950 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100"
              onClick={() => setOpen(false)}
              aria-label="Close sidebar"
            >
              ✕
            </button>
            {nav}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        {nav}
      </div>
    </>
  );
}
```

- [ ] **Step 2: Commit**

```
git add components/Sidebar.tsx
git commit -m "feat: redesign sidebar with clean indigo active state and subject grouping"
```

---

### Task 9: Update chapter page — header, layout, remove PrintButton

**Files:**
- Modify: `app/[stdId]/[subjId]/[chapterId]/page.tsx`

- [ ] **Step 1: Update the chapter page**

```tsx
import { notFound } from 'next/navigation';
import { CURRICULUM, getAllChapters, getChapter } from '@/lib/curriculum';
import { renderMarkdown } from '@/lib/markdown';
import { ChapterContent } from '@/components/ChapterContent';
import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';

interface PageProps {
  params: { stdId: string; subjId: string; chapterId: string };
}

export async function generateStaticParams() {
  return getAllChapters()
    .filter(ch => ch.mdFile)
    .map(ch => ({ stdId: ch.stdId, subjId: ch.subjId, chapterId: ch.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const ch = getChapter(params.stdId, params.subjId, params.chapterId);
  return { title: ch ? `${ch.title} — SSCPrepNotes` : 'SSCPrepNotes' };
}

export default async function ChapterPage({ params }: PageProps) {
  const { stdId, subjId, chapterId } = params;
  const ch = getChapter(stdId, subjId, chapterId);
  if (!ch || !ch.mdFile) notFound();

  const html = await renderMarkdown(ch.mdFile);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="no-print sticky top-0 z-10 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 px-6 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {stdId.replace('std', 'Std ')} / {subjId.toUpperCase()}
          </span>
          <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate leading-tight">
            {ch.title}
          </h1>
        </div>
        <SearchBar />
        <ThemeToggle />
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          curriculum={CURRICULUM}
          stdId={stdId}
          subjId={subjId}
          currentChapterId={chapterId}
        />
        <main className="flex-1 overflow-y-auto py-10">
          <div className="max-w-[720px] mx-auto px-9">
            <ChapterContent html={html} />
          </div>
        </main>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run full test suite one final time**

```
npx jest --no-coverage
```

Expected: all tests pass.

- [ ] **Step 3: Final commit**

```
git add "app/[stdId]/[subjId]/[chapterId]/page.tsx"
git commit -m "feat: update chapter page header with frosted glass, remove PrintButton, center content"
```
