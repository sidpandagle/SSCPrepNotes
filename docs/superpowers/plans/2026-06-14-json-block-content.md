# JSON Block Content System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the markdown → HTML rendering pipeline with a structured JSON block schema and native React component renderer.

**Architecture:** Chapter content is stored as typed JSON files in `content/<stdId>/<subjId>/<chapterId>.json`. A `BlockRenderer` maps each block to a React component. The chapter page reads JSON, renders a hero from top-level fields, and passes blocks to `BlockRenderer`. The markdown pipeline (remark/rehype/unified) is deleted entirely.

**Tech Stack:** Next.js 13+ App Router, TypeScript, KaTeX (direct, `katex` package), Jest + ts-jest (node env), `react-dom/server` for component tests.

---

## File Map

**Create:**
- `lib/content-schema.ts` — TypeScript discriminated union for all block types + `ChapterContent`
- `lib/read-content.ts` — reads + JSON-parses content files from `content/`
- `content/std10/sci/ch01.json` — Gravitation chapter content (representative sample)
- `components/Inline.tsx` — parses `**bold**`, `*italic*`, `$math$` → React nodes
- `components/BlockRenderer.tsx` — maps `block.type` to component, auto-injects ad slots
- `components/blocks/ParagraphBlock.tsx`
- `components/blocks/HeadingBlock.tsx`
- `components/blocks/CalloutBlock.tsx`
- `components/blocks/FormulaBlock.tsx` — KaTeX display math
- `components/blocks/ScientistBlock.tsx`
- `components/blocks/SolvedExampleBlock.tsx`
- `components/blocks/TableBlock.tsx`
- `components/blocks/ExerciseBlock.tsx`
- `components/blocks/FigureBlock.tsx`
- `components/blocks/AdSlotBlock.tsx` — wraps existing `<AdSlot>`
- `__tests__/fixtures/content/std10/sci/ch01.json` — test fixture

**Modify:**
- `lib/curriculum.ts` — rename `mdFile` → `contentFile`; populate for ch01/ch02
- `app/[stdId]/[subjId]/[chapterId]/page.tsx` — use `readChapterContent`, render hero + `BlockRenderer`, remove `renderMarkdown` and aside AdSlot
- `app/globals.css` — add KaTeX CSS import; remove obsolete `.callout` CSS
- `__tests__/curriculum.test.ts` — update `ch.mdFile` references to `ch.contentFile`
- `jest.config.ts` — clean up `transformIgnorePatterns` (remove deleted packages)

**Delete (Task 13):**
- `components/ChapterContent.tsx`
- `lib/markdown.ts`, `lib/rehype-figures.ts`, `lib/rehype-obsidian-callouts.ts`, `lib/remark-highlights.ts`
- `html/` directory
- `__tests__/markdown.test.ts`, `__tests__/rehype-figures.test.ts`, `__tests__/rehype-obsidian-callouts.test.ts`, `__tests__/remark-highlights.test.ts`

**Test files (new):**
- `__tests__/read-content.test.ts`
- `__tests__/Inline.test.ts`
- `__tests__/CalloutBlock.test.ts`
- `__tests__/BlockRenderer.test.ts`

---

## Task 1: TypeScript Content Schema

**Files:**
- Create: `lib/content-schema.ts`

- [ ] **Step 1: Create the schema file**

```typescript
// lib/content-schema.ts
export type InlineText = string

export type CalloutVariant =
  | 'important' | 'info' | 'tip' | 'note'
  | 'summary' | 'example' | 'question'

export type KV   = { key: string; value: string }
export type Step = { label: string; content: InlineText }

export type ParagraphBlock     = { type: 'paragraph'; text: InlineText }
export type HeadingBlock       = { type: 'heading'; level: 2 | 3; text: string }
export type CalloutBlock       = { type: 'callout'; variant: CalloutVariant; title: string; body: InlineText }
export type FormulaBlock       = { type: 'formula'; label: string; latex: string }
export type ScientistBlock     = { type: 'scientist'; name: string; years: string; emoji: string; body: InlineText }
export type SolvedExampleBlock = {
  type: 'solved_example'
  question: InlineText
  steps: Step[]
  answer: string
  title?: string
  given?: KV[]
}
export type TableBlock         = { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
export type ExerciseBlock      = { type: 'exercise'; num: string; question: InlineText }
export type FigureBlock        = { type: 'figure'; num: string; caption: string; prompt: string }
export type AdSlotBlock        = { type: 'ad_slot' }

export type Block =
  | ParagraphBlock
  | HeadingBlock
  | CalloutBlock
  | FormulaBlock
  | ScientistBlock
  | SolvedExampleBlock
  | TableBlock
  | ExerciseBlock
  | FigureBlock
  | AdSlotBlock

export type ChapterContent = {
  title: string
  num: string
  subject: string
  grade: string
  emoji?: string
  topics: string[]
  blocks: Block[]
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 3: Commit**

```bash
git add lib/content-schema.ts
git commit -m "feat: add JSON block content schema types"
```

---

## Task 2: Content File Reader

**Files:**
- Create: `lib/read-content.ts`
- Create: `__tests__/read-content.test.ts`
- Create: `__tests__/fixtures/content/std10/sci/ch01.json`

- [ ] **Step 1: Create the test fixture directory and file**

Create `__tests__/fixtures/content/std10/sci/ch01.json`:
```json
{
  "title": "Test Chapter",
  "num": "01",
  "subject": "Science",
  "grade": "10",
  "topics": ["Topic A"],
  "blocks": [
    { "type": "paragraph", "text": "Hello world" }
  ]
}
```

- [ ] **Step 2: Write the failing test**

```typescript
// __tests__/read-content.test.ts
import path from 'path';
import { readChapterContent } from '@/lib/read-content';

const FIXTURES = path.join(__dirname, 'fixtures/content');

describe('readChapterContent', () => {
  it('parses a valid JSON content file', async () => {
    const content = await readChapterContent('std10/sci/ch01.json', FIXTURES);
    expect(content.title).toBe('Test Chapter');
    expect(content.blocks).toHaveLength(1);
    expect(content.blocks[0].type).toBe('paragraph');
  });

  it('throws when file does not exist', async () => {
    await expect(readChapterContent('nope.json', FIXTURES)).rejects.toThrow();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx jest read-content --no-coverage`
Expected: FAIL — "Cannot find module '@/lib/read-content'"

- [ ] **Step 4: Implement the reader**

```typescript
// lib/read-content.ts
import fs from 'fs/promises';
import path from 'path';
import type { ChapterContent } from './content-schema';

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), 'content');

export async function readChapterContent(
  contentFile: string,
  contentDir: string = DEFAULT_CONTENT_DIR
): Promise<ChapterContent> {
  const filePath = path.join(contentDir, contentFile);
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw) as ChapterContent;
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx jest read-content --no-coverage`
Expected: PASS (2 tests)

- [ ] **Step 6: Commit**

```bash
git add lib/read-content.ts __tests__/read-content.test.ts __tests__/fixtures/content/std10/sci/ch01.json
git commit -m "feat: add content file reader with tests"
```

---

## Task 3: Update Curriculum

**Files:**
- Modify: `lib/curriculum.ts`
- Modify: `__tests__/curriculum.test.ts`

- [ ] **Step 1: Rename `mdFile` to `contentFile` in the Chapter type**

In `lib/curriculum.ts` line 8, change:
```typescript
// Before
  mdFile?: string;
// After
  contentFile?: string;
```

- [ ] **Step 2: Populate `contentFile` for the two existing science chapters and clear others**

In `SCI_CHAPTERS`, add `contentFile` to ch01 and ch02, remove `mdFile` from all entries:
```typescript
const SCI_CHAPTERS: Chapter[] = [
  { id: 'ch01', num: '01', title: 'Gravitation',                         subject: 'Physics',   stdId: 'std10', subjId: 'sci', contentFile: 'std10/sci/ch01.json' },
  { id: 'ch02', num: '02', title: 'Periodic Classification of Elements', subject: 'Chemistry', stdId: 'std10', subjId: 'sci', contentFile: 'std10/sci/ch02.json' },
  { id: 'ch03', num: '03', title: 'Chemical Reactions and Equations',    subject: 'Chemistry', stdId: 'std10', subjId: 'sci' },
  { id: 'ch04', num: '04', title: 'Effects of Electric Current',         subject: 'Physics',   stdId: 'std10', subjId: 'sci' },
  { id: 'ch05', num: '05', title: 'Heat',                                subject: 'Physics',   stdId: 'std10', subjId: 'sci' },
  { id: 'ch06', num: '06', title: 'Refraction of Light',                 subject: 'Physics',   stdId: 'std10', subjId: 'sci' },
  { id: 'ch07', num: '07', title: 'Lenses',                              subject: 'Physics',   stdId: 'std10', subjId: 'sci' },
  { id: 'ch08', num: '08', title: 'Metallurgy',                          subject: 'Chemistry', stdId: 'std10', subjId: 'sci' },
  { id: 'ch09', num: '09', title: 'Carbon Compounds',                    subject: 'Chemistry', stdId: 'std10', subjId: 'sci' },
  { id: 'ch10', num: '10', title: 'Space Missions',                      subject: 'Science',   stdId: 'std10', subjId: 'sci' },
];
```
All other chapter arrays (math, std12) have no `contentFile` — leave them as-is (just remove `mdFile` if any had it; they didn't).

- [ ] **Step 3: Update the chapter page to unblock TypeScript**

In `app/[stdId]/[subjId]/[chapterId]/page.tsx`, make two targeted changes so `tsc` passes while the full rewrite waits for Task 12:

Line 17 — change the filter:
```typescript
// Before
    .filter(ch => ch.mdFile)
// After
    .filter(ch => ch.contentFile)
```

Line 28 — change the guard:
```typescript
// Before
  if (!ch || !ch.mdFile) notFound();
// After
  if (!ch || !ch.contentFile) notFound();
```

Line 30 — change the argument (temporary, full rewrite in Task 12):
```typescript
// Before
  const html = await renderMarkdown(ch.mdFile);
// After
  const html = await renderMarkdown(ch.contentFile);
```

- [ ] **Step 4: Update the curriculum test**

In `__tests__/curriculum.test.ts`, find the test `'std10 sci chapters have mdFile'` and update it:
```typescript
// Before
  it('std10 sci chapters have mdFile', () => {
    const std10 = CURRICULUM.find(s => s.id === 'std10')!;
    const sci = std10.subjects.find(s => s.id === 'sci')!;
    expect(sci.chapters.length).toBeGreaterThan(0);
    sci.chapters.forEach(ch => {
      expect(ch.mdFile).toBeDefined();
    });
  });

// After
  it('std10 sci ch01 and ch02 have contentFile', () => {
    const std10 = CURRICULUM.find(s => s.id === 'std10')!;
    const sci = std10.subjects.find(s => s.id === 'sci')!;
    const ch01 = sci.chapters.find(c => c.id === 'ch01')!;
    const ch02 = sci.chapters.find(c => c.id === 'ch02')!;
    expect(ch01.contentFile).toBe('std10/sci/ch01.json');
    expect(ch02.contentFile).toBe('std10/sci/ch02.json');
  });
```

- [ ] **Step 5: Run curriculum test to verify it passes**

Run: `npx jest curriculum --no-coverage`
Expected: PASS

- [ ] **Step 6: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 7: Commit**

```bash
git add lib/curriculum.ts __tests__/curriculum.test.ts app/[stdId]/[subjId]/[chapterId]/page.tsx
git commit -m "feat: rename mdFile to contentFile, wire ch01+ch02 content paths"
```

---

## Task 4: Sample Content File

**Files:**
- Create: `content/std10/sci/ch01.json`

- [ ] **Step 1: Create the content directory and Gravitation chapter file**

```bash
mkdir -p content/std10/sci
```

Create `content/std10/sci/ch01.json`:
```json
{
  "title": "Gravitation",
  "num": "01",
  "subject": "Science",
  "grade": "10",
  "emoji": "🌍",
  "topics": ["Circular Motion", "Kepler's Laws", "Gravitation", "Free Fall", "Escape Velocity"],
  "blocks": [
    { "type": "heading", "level": 2, "text": "📌 Introduction" },
    { "type": "paragraph", "text": "**Gravitation** is the force of attraction between any two objects in the universe. The greater the mass, the stronger the pull." },
    { "type": "callout", "variant": "important", "title": "Universal Law", "body": "Every object attracts every other object with a force proportional to the product of their masses and *inversely proportional* to the square of the distance between them." },
    { "type": "heading", "level": 2, "text": "⚖️ Newton's Law of Gravitation" },
    { "type": "scientist", "name": "Isaac Newton", "years": "1643–1727", "emoji": "🍎", "body": "Formulated the universal law of gravitation in 1687. He showed that the same force governing falling objects on Earth also keeps the Moon in orbit." },
    { "type": "formula", "label": "Newton's Law of Gravitation", "latex": "F = \\frac{G\\,m_1\\,m_2}{r^2}" },
    { "type": "table", "caption": "Important constants", "headers": ["Quantity", "Symbol", "Value"], "rows": [["Gravitational constant", "G", "6.674 × 10⁻¹¹ N m² kg⁻²"], ["Acceleration due to gravity (Earth)", "g", "9.8 m s⁻²"]] },
    { "type": "ad_slot" },
    { "type": "heading", "level": 2, "text": "🔬 Solved Example" },
    {
      "type": "solved_example",
      "title": "Example 1",
      "question": "Two objects of mass $m_1 = 5\\,\\text{kg}$ and $m_2 = 10\\,\\text{kg}$ are separated by $r = 2\\,\\text{m}$. Find the gravitational force.",
      "given": [
        { "key": "m₁", "value": "5 kg" },
        { "key": "m₂", "value": "10 kg" },
        { "key": "r",  "value": "2 m" },
        { "key": "G",  "value": "6.674 × 10⁻¹¹ N m² kg⁻²" }
      ],
      "steps": [
        { "label": "Write formula",    "content": "$F = G\\,m_1\\,m_2 / r^2$" },
        { "label": "Substitute",       "content": "$F = (6.674 \\times 10^{-11} \\times 5 \\times 10) / 4$" },
        { "label": "Calculate",        "content": "$F = 8.34 \\times 10^{-10}\\,\\text{N}$" }
      ],
      "answer": "8.34 × 10⁻¹⁰ N"
    },
    { "type": "heading", "level": 2, "text": "📝 Practice Exercises" },
    { "type": "exercise", "num": "Q1", "question": "State Newton's universal law of gravitation." },
    { "type": "exercise", "num": "Q2", "question": "What happens to the gravitational force if the distance between two objects is *doubled*?" },
    { "type": "callout", "variant": "tip", "title": "Exam Tip", "body": "Always write the unit of G as **N m² kg⁻²** in your answers." },
    { "type": "figure", "num": "1.1", "caption": "Earth's gravitational field", "prompt": "Diagram showing Earth at centre with concentric dashed circles representing field lines and arrows pointing inward, a satellite in circular orbit at the outermost ring, labelled with r and F" }
  ]
}
```

- [ ] **Step 2: Commit**

```bash
git add content/
git commit -m "feat: add Gravitation chapter content JSON"
```

---

## Task 5: Inline Text Renderer

**Files:**
- Create: `components/Inline.tsx`
- Create: `__tests__/Inline.test.ts`

- [ ] **Step 1: Write the failing test**

```typescript
// __tests__/Inline.test.ts
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Inline } from '@/components/Inline';

describe('Inline', () => {
  it('renders plain text', () => {
    const html = renderToStaticMarkup(React.createElement(Inline, { text: 'hello world' }));
    expect(html).toContain('hello world');
  });

  it('renders bold text in <strong>', () => {
    const html = renderToStaticMarkup(React.createElement(Inline, { text: 'this is **bold** text' }));
    expect(html).toContain('<strong>bold</strong>');
  });

  it('renders italic text in <em>', () => {
    const html = renderToStaticMarkup(React.createElement(Inline, { text: 'this is *italic* text' }));
    expect(html).toContain('<em>italic</em>');
  });

  it('renders inline math as a span containing katex output', () => {
    const html = renderToStaticMarkup(React.createElement(Inline, { text: 'force $F = ma$' }));
    expect(html).toContain('katex');
  });

  it('renders mixed content', () => {
    const html = renderToStaticMarkup(React.createElement(Inline, { text: '**Bold** and *italic* and $x^2$' }));
    expect(html).toContain('<strong>Bold</strong>');
    expect(html).toContain('<em>italic</em>');
    expect(html).toContain('katex');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest Inline --no-coverage`
Expected: FAIL — "Cannot find module '@/components/Inline'"

- [ ] **Step 3: Implement Inline**

```tsx
// components/Inline.tsx
import React from 'react';
import katex from 'katex';

const TOKEN_RE = /(\*\*[^*]+\*\*|\*[^*]+\*|\$[^$]+\$)/g;

export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN_RE).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          const html = katex.renderToString(part.slice(1, -1), { throwOnError: false });
          return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest Inline --no-coverage`
Expected: PASS (5 tests)

- [ ] **Step 5: Commit**

```bash
git add components/Inline.tsx __tests__/Inline.test.ts
git commit -m "feat: add Inline component for bold/italic/math rendering"
```

---

## Task 6: Simple Block Components

**Files:**
- Create: `components/blocks/ParagraphBlock.tsx`
- Create: `components/blocks/HeadingBlock.tsx`
- Create: `components/blocks/TableBlock.tsx`
- Create: `components/blocks/ExerciseBlock.tsx`
- Create: `components/blocks/FigureBlock.tsx`

- [ ] **Step 1: Create ParagraphBlock**

```tsx
// components/blocks/ParagraphBlock.tsx
import { Inline } from '@/components/Inline';
import type { ParagraphBlock as T } from '@/lib/content-schema';

export function ParagraphBlock({ block }: { block: T }) {
  return (
    <p className="mb-3 text-gray-800 dark:text-gray-200 leading-relaxed">
      <Inline text={block.text} />
    </p>
  );
}
```

- [ ] **Step 2: Create HeadingBlock**

```tsx
// components/blocks/HeadingBlock.tsx
import type { HeadingBlock as T } from '@/lib/content-schema';

export function HeadingBlock({ block }: { block: T }) {
  if (block.level === 2) {
    return (
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-10 mb-4 pb-2 border-b-2 border-indigo-100 dark:border-indigo-900">
        {block.text}
      </h2>
    );
  }
  return (
    <h3 className="text-base font-bold text-indigo-600 dark:text-indigo-400 mt-6 mb-2">
      {block.text}
    </h3>
  );
}
```

- [ ] **Step 3: Create TableBlock**

```tsx
// components/blocks/TableBlock.tsx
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
                <td key={ci} className="px-3 py-2 border-b border-gray-200 dark:border-gray-700">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

- [ ] **Step 4: Create ExerciseBlock**

```tsx
// components/blocks/ExerciseBlock.tsx
import { Inline } from '@/components/Inline';
import type { ExerciseBlock as T } from '@/lib/content-schema';

export function ExerciseBlock({ block }: { block: T }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-5 py-4 my-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
        {block.num}
      </div>
      <p className="text-sm text-gray-800 dark:text-gray-200"><Inline text={block.question} /></p>
    </div>
  );
}
```

- [ ] **Step 5: Create FigureBlock**

```tsx
// components/blocks/FigureBlock.tsx
import type { FigureBlock as T } from '@/lib/content-schema';

export function FigureBlock({ block }: { block: T }) {
  return (
    <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 my-5 bg-gray-50 dark:bg-gray-900 text-center">
      <div className="text-3xl mb-2">🖼️</div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
        Figure {block.num}
      </div>
      <p className="text-sm italic text-gray-500 dark:text-gray-400 mb-3">{block.caption}</p>
      <div className="text-[10px] font-bold uppercase tracking-wider text-orange-500 mb-1">AI Image Prompt</div>
      <p className="text-xs text-gray-700 dark:text-gray-300 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-md px-3 py-2 text-left leading-relaxed">
        {block.prompt}
      </p>
    </div>
  );
}
```

- [ ] **Step 6: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 7: Commit**

```bash
git add components/blocks/ParagraphBlock.tsx components/blocks/HeadingBlock.tsx components/blocks/TableBlock.tsx components/blocks/ExerciseBlock.tsx components/blocks/FigureBlock.tsx
git commit -m "feat: add paragraph, heading, table, exercise, figure block components"
```

---

## Task 7: Callout Block

**Files:**
- Create: `components/blocks/CalloutBlock.tsx`
- Create: `__tests__/CalloutBlock.test.ts`

- [ ] **Step 1: Write the failing test**

```typescript
// __tests__/CalloutBlock.test.ts
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CalloutBlock } from '@/components/blocks/CalloutBlock';

describe('CalloutBlock', () => {
  it('renders title and body', () => {
    const html = renderToStaticMarkup(
      React.createElement(CalloutBlock, {
        block: { type: 'callout', variant: 'info', title: 'Note', body: 'Some info here' },
      })
    );
    expect(html).toContain('Note');
    expect(html).toContain('Some info here');
  });

  it('applies variant border colour for important', () => {
    const html = renderToStaticMarkup(
      React.createElement(CalloutBlock, {
        block: { type: 'callout', variant: 'important', title: 'Warning', body: 'Watch out' },
      })
    );
    expect(html).toContain('border-orange-400');
  });

  it('applies variant border colour for tip', () => {
    const html = renderToStaticMarkup(
      React.createElement(CalloutBlock, {
        block: { type: 'callout', variant: 'tip', title: 'Tip', body: 'Helpful' },
      })
    );
    expect(html).toContain('border-cyan-400');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest CalloutBlock --no-coverage`
Expected: FAIL — "Cannot find module '@/components/blocks/CalloutBlock'"

- [ ] **Step 3: Implement CalloutBlock**

```tsx
// components/blocks/CalloutBlock.tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest CalloutBlock --no-coverage`
Expected: PASS (3 tests)

- [ ] **Step 5: Commit**

```bash
git add components/blocks/CalloutBlock.tsx __tests__/CalloutBlock.test.ts
git commit -m "feat: add CalloutBlock with all seven variants"
```

---

## Task 8: Formula Block + KaTeX CSS

**Files:**
- Create: `components/blocks/FormulaBlock.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Add KaTeX CSS import to globals**

Open `app/globals.css`. Add this line at the very top, before `@tailwind base`:
```css
@import 'katex/dist/katex.min.css';
```

- [ ] **Step 2: Create FormulaBlock**

```tsx
// components/blocks/FormulaBlock.tsx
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
```

- [ ] **Step 3: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 4: Commit**

```bash
git add components/blocks/FormulaBlock.tsx app/globals.css
git commit -m "feat: add FormulaBlock with KaTeX display math"
```

---

## Task 9: Scientist Block + SolvedExample Block

**Files:**
- Create: `components/blocks/ScientistBlock.tsx`
- Create: `components/blocks/SolvedExampleBlock.tsx`

- [ ] **Step 1: Create ScientistBlock**

```tsx
// components/blocks/ScientistBlock.tsx
import { Inline } from '@/components/Inline';
import type { ScientistBlock as T } from '@/lib/content-schema';

export function ScientistBlock({ block }: { block: T }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-6 py-5 my-5 flex gap-4 items-start">
      <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-2xl flex-shrink-0">
        {block.emoji}
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-0.5">{block.name}</h4>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{block.years}</p>
        <p className="text-sm text-gray-700 dark:text-gray-300"><Inline text={block.body} /></p>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create SolvedExampleBlock**

```tsx
// components/blocks/SolvedExampleBlock.tsx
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
```

- [ ] **Step 3: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 4: Commit**

```bash
git add components/blocks/ScientistBlock.tsx components/blocks/SolvedExampleBlock.tsx
git commit -m "feat: add ScientistBlock and SolvedExampleBlock components"
```

---

## Task 10: AdSlotBlock

**Files:**
- Create: `components/blocks/AdSlotBlock.tsx`

- [ ] **Step 1: Create AdSlotBlock**

```tsx
// components/blocks/AdSlotBlock.tsx
import { AdSlot } from '@/components/AdSlot';

export function AdSlotBlock() {
  return (
    <div className="my-8 flex justify-center" data-testid="ad-slot-block">
      <AdSlot size="leaderboard" />
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 3: Commit**

```bash
git add components/blocks/AdSlotBlock.tsx
git commit -m "feat: add AdSlotBlock wrapping existing AdSlot component"
```

---

## Task 11: BlockRenderer

**Files:**
- Create: `components/BlockRenderer.tsx`
- Create: `__tests__/BlockRenderer.test.ts`

- [ ] **Step 1: Write the failing test**

```typescript
// __tests__/BlockRenderer.test.ts
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BlockRenderer } from '@/components/BlockRenderer';
import type { Block } from '@/lib/content-schema';

describe('BlockRenderer', () => {
  it('renders a paragraph block', () => {
    const blocks: Block[] = [{ type: 'paragraph', text: 'Hello world' }];
    const html = renderToStaticMarkup(React.createElement(BlockRenderer, { blocks }));
    expect(html).toContain('Hello world');
  });

  it('renders a heading block', () => {
    const blocks: Block[] = [{ type: 'heading', level: 2, text: 'My Section' }];
    const html = renderToStaticMarkup(React.createElement(BlockRenderer, { blocks }));
    expect(html).toContain('<h2');
    expect(html).toContain('My Section');
  });

  it('renders an explicit ad_slot block', () => {
    const blocks: Block[] = [
      { type: 'paragraph', text: 'Before' },
      { type: 'ad_slot' },
      { type: 'paragraph', text: 'After' },
    ];
    const html = renderToStaticMarkup(React.createElement(BlockRenderer, { blocks }));
    expect(html).toContain('data-testid="ad-slot-block"');
  });

  it('auto-injects an ad slot after adInterval content blocks', () => {
    const blocks: Block[] = Array.from({ length: 6 }, (_, i) => ({
      type: 'paragraph' as const,
      text: `Block ${i}`,
    }));
    const html = renderToStaticMarkup(
      React.createElement(BlockRenderer, { blocks, adInterval: 5 })
    );
    expect(html).toContain('data-testid="ad-slot-block"');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest BlockRenderer --no-coverage`
Expected: FAIL — "Cannot find module '@/components/BlockRenderer'"

- [ ] **Step 3: Implement BlockRenderer**

```tsx
// components/BlockRenderer.tsx
import React from 'react';
import type { Block } from '@/lib/content-schema';
import { ParagraphBlock }     from './blocks/ParagraphBlock';
import { HeadingBlock }       from './blocks/HeadingBlock';
import { CalloutBlock }       from './blocks/CalloutBlock';
import { FormulaBlock }       from './blocks/FormulaBlock';
import { ScientistBlock }     from './blocks/ScientistBlock';
import { SolvedExampleBlock } from './blocks/SolvedExampleBlock';
import { TableBlock }         from './blocks/TableBlock';
import { ExerciseBlock }      from './blocks/ExerciseBlock';
import { FigureBlock }        from './blocks/FigureBlock';
import { AdSlotBlock }        from './blocks/AdSlotBlock';

const DEFAULT_AD_INTERVAL = 15;

function renderBlock(block: Block, key: number) {
  switch (block.type) {
    case 'paragraph':     return <ParagraphBlock     key={key} block={block} />;
    case 'heading':       return <HeadingBlock       key={key} block={block} />;
    case 'callout':       return <CalloutBlock       key={key} block={block} />;
    case 'formula':       return <FormulaBlock       key={key} block={block} />;
    case 'scientist':     return <ScientistBlock     key={key} block={block} />;
    case 'solved_example':return <SolvedExampleBlock key={key} block={block} />;
    case 'table':         return <TableBlock         key={key} block={block} />;
    case 'exercise':      return <ExerciseBlock      key={key} block={block} />;
    case 'figure':        return <FigureBlock        key={key} block={block} />;
    case 'ad_slot':       return <AdSlotBlock        key={key} />;
  }
}

interface BlockRendererProps {
  blocks: Block[];
  adInterval?: number;
}

export function BlockRenderer({ blocks, adInterval = DEFAULT_AD_INTERVAL }: BlockRendererProps) {
  const nodes: React.ReactNode[] = [];
  let contentCount = 0;

  blocks.forEach((block, i) => {
    if (block.type !== 'ad_slot') {
      contentCount++;
      if (contentCount % adInterval === 0) {
        nodes.push(<AdSlotBlock key={`auto-ad-${i}`} />);
      }
    }
    nodes.push(renderBlock(block, i));
  });

  return <div>{nodes}</div>;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest BlockRenderer --no-coverage`
Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```bash
git add components/BlockRenderer.tsx __tests__/BlockRenderer.test.ts
git commit -m "feat: add BlockRenderer with auto ad injection every 15 content blocks"
```

---

## Task 12: Update Chapter Page

**Files:**
- Modify: `app/[stdId]/[subjId]/[chapterId]/page.tsx`

- [ ] **Step 1: Replace the chapter page**

Replace the entire file with:

```tsx
// app/[stdId]/[subjId]/[chapterId]/page.tsx
import { notFound } from 'next/navigation';
import { CURRICULUM, getAllChapters, getChapter } from '@/lib/curriculum';
import { readChapterContent } from '@/lib/read-content';
import { BlockRenderer } from '@/components/BlockRenderer';
import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBar } from '@/components/SearchBar';

interface PageProps {
  params: { stdId: string; subjId: string; chapterId: string };
}

export async function generateStaticParams() {
  return getAllChapters()
    .filter(ch => ch.contentFile)
    .map(ch => ({ stdId: ch.stdId, subjId: ch.subjId, chapterId: ch.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const ch = getChapter(params.stdId, params.subjId, params.chapterId);
  return { title: ch ? `${ch.title} — SSCPrepNotes` : 'SSCPrepNotes' };
}

export default async function ChapterPage({ params }: PageProps) {
  const { stdId, subjId, chapterId } = params;
  const ch = getChapter(stdId, subjId, chapterId);
  if (!ch || !ch.contentFile) notFound();

  const content = await readChapterContent(ch.contentFile);

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Header */}
      <header className="no-print sticky top-0 z-10 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 px-6 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {stdId.replace('std', 'Std ')} / {subjId.toUpperCase()}
          </span>
          <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate leading-tight">
            {content.title}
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
          <div className="px-9 max-w-[720px] mx-auto">
            {/* Hero */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 text-white rounded-xl px-10 py-9 mb-9">
              <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">
                Chapter {content.num} · {content.subject} — Grade {content.grade}
              </div>
              <h1 className="text-3xl font-extrabold mb-4">
                {content.emoji} {content.title}
              </h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {content.topics.map(t => (
                  <span key={t} className="bg-white/15 border border-white/30 rounded-full px-3 py-0.5 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Content blocks */}
            <BlockRenderer blocks={content.blocks} />
          </div>
        </main>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 3: Run the dev server and verify the page loads**

Run: `npm run dev`

Open `http://localhost:3000/std10/sci/ch01`. Verify:
- Sidebar and header render with existing styles
- Indigo hero card shows "🌍 Gravitation", chapter num, grade, and topic tags
- Blocks render in order: heading → paragraph → callout → heading → scientist card → formula (dark bg with LaTeX) → table → ad slot → solved example → exercises → tip callout → figure placeholder
- Dark mode toggle still works (blocks use `dark:` Tailwind classes)

Stop the dev server.

- [ ] **Step 4: Run all tests**

Run: `npx jest --no-coverage`
Expected: all tests pass (curriculum, read-content, Inline, CalloutBlock, BlockRenderer)

- [ ] **Step 5: Commit**

```bash
git add "app/[stdId]/[subjId]/[chapterId]/page.tsx"
git commit -m "feat: wire chapter page to JSON block content system"
```

---

## Task 13: Cleanup

**Files:**
- Delete: `components/ChapterContent.tsx`
- Delete: `lib/markdown.ts`, `lib/rehype-figures.ts`, `lib/rehype-obsidian-callouts.ts`, `lib/remark-highlights.ts`
- Delete: `html/` directory
- Delete: `__tests__/markdown.test.ts`, `__tests__/rehype-figures.test.ts`, `__tests__/rehype-obsidian-callouts.test.ts`, `__tests__/remark-highlights.test.ts`
- Modify: `app/globals.css` — remove obsolete `.callout` block
- Modify: `jest.config.ts` — clean up `transformIgnorePatterns`

- [ ] **Step 1: Delete source files and test files for the old pipeline**

```bash
rm components/ChapterContent.tsx
rm lib/markdown.ts lib/rehype-figures.ts lib/rehype-obsidian-callouts.ts lib/remark-highlights.ts
rm -rf html/
rm __tests__/markdown.test.ts __tests__/rehype-figures.test.ts __tests__/rehype-obsidian-callouts.test.ts __tests__/remark-highlights.test.ts
```

- [ ] **Step 2: Remove unused npm packages**

```bash
npm uninstall unified remark-parse remark-gfm remark-math remark-rehype rehype-katex rehype-stringify unist-util-visit
```

`katex` is NOT removed — it is used directly by `FormulaBlock` and `Inline`.

- [ ] **Step 3: Remove obsolete CSS from globals.css**

In `app/globals.css`, delete everything from the comment `/* ── Callout cards */` down through the end of the callout block (the old callout styles are now handled by Tailwind classes in `CalloutBlock.tsx`). Keep `@tailwind base`, `@tailwind components`, `@tailwind utilities`, and the KaTeX import added in Task 8.

- [ ] **Step 4: Simplify jest.config.ts transformIgnorePatterns**

Replace the long `transformIgnorePatterns` list (which referenced the now-deleted packages) with a minimal version:

```typescript
// jest.config.ts
import type { Config } from 'jest';

const config: Config = {
  testTimeout: 60000,
  testEnvironment: 'node',
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      useESM: true,
      tsconfig: { module: 'ESNext', moduleResolution: 'bundler' },
    }],
  },
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  testMatch: ['**/__tests__/**/*.test.ts'],
};

export default config;
```

- [ ] **Step 5: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: no errors

- [ ] **Step 6: Run all tests**

Run: `npx jest --no-coverage`
Expected: PASS — curriculum, read-content, Inline, CalloutBlock, BlockRenderer (5 test files)

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: remove markdown pipeline, html files, and stale tests"
```
