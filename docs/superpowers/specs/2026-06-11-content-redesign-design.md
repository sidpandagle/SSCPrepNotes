# SSCPrepNotes — Content Redesign Spec

**Date:** 2026-06-11
**Goal:** Replace the generic markdown rendering with a clean, Notion/Linear-style reading experience that feels like a modern study app — rich callout cards, Inter typography, styled figure blocks, and a redesigned sidebar.

---

## 1. Architecture

Keep all markdown files as the source of truth — no migration.

Extend the existing `unified` rehype pipeline with three plugins:

### 1a. `lib/rehype-obsidian-callouts.ts` (extend existing)
- Add two missing callout types: `example` and `important`
- Inject an icon `<span>` as the first child of `.callout-header` per type:
  - `abstract` → 📋
  - `question` → ❓
  - `tip` → 💡
  - `info` → 🧑‍🔬
  - `warning` → ⚠️
  - `example` → 🔬
  - `important` → 📌
- Wrap remaining children (after the title `<p>` is removed) in a `<div class="callout-body">` element
- Output structure per callout:
  ```html
  <div class="callout callout-{type}">
    <div class="callout-header">
      <span class="callout-icon">EMOJI</span>
      TITLE
    </div>
    <div class="callout-body">...remaining children...</div>
  </div>
  ```

### 1b. `lib/rehype-figures.ts` (new)
- Detect blockquotes matching `> **Figure X.Y** — caption text`
- Convert to:
  ```html
  <div class="figure-block">
    <img src="/figures/ch{N}-fig{M}.jpg" alt="..." />  <!-- if file exists -->
    <div class="figure-caption"><strong>Figure X.Y</strong> — caption text</div>
  </div>
  ```
- Image lookup: `public/figures/ch{chapterNum}-fig{figureNum}.jpg` — if no image found, render caption-only (no `<img>` tag). No broken image states.

### 1c. `lib/remark-highlights.ts` (new, remark-level)
- Parse Obsidian `==term==` highlight syntax into `<mark class="term">term</mark>` at the remark text-node level (before HTML serialisation). This must be a remark plugin — not rehype — because `==` spans live inside text nodes, not HTML elements.
- Use `visit` on `text` nodes, split on `==...==` pattern, replace with `html` nodes containing `<mark class="term">...</mark>`.

---

## 2. Styling — `app/globals.css`

Replace current callout styles entirely. New rules:

### Callout cards
```css
.callout { border-radius: 10px; border: 1px solid; margin: 20px 0; overflow: hidden; }
.callout-header { display: flex; align-items: center; gap: 8px; padding: 10px 14px;
                  font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.7px; }
.callout-icon { width: 20px; height: 20px; border-radius: 5px; font-size: 12px; }
.callout-body { padding: 12px 14px 14px; font-size: 14px; line-height: 1.75; color: #374151; }
```

Per-type color tokens (light mode / dark mode pairs):
| Type | Border | Header bg | Header text |
|------|--------|-----------|-------------|
| abstract | `#ddd6fe` | `#ede9fe` | `#6d28d9` |
| question | `#fde68a` | `#fef3c7` | `#92400e` |
| tip | `#a7f3d0` | `#d1fae5` | `#065f46` |
| info | `#bae6fd` | `#e0f2fe` | `#0c4a6e` |
| warning | `#fed7aa` | `#ffedd5` | `#9a3412` |
| example | `#d1d5db` | `#f3f4f6` | `#374151` |
| important | `#fca5a5` | `#fee2e2` | `#991b1b` |

### Figure blocks
```css
.figure-block { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;
                overflow: hidden; margin: 20px 0; }
.figure-block img { width: 100%; max-height: 280px; object-fit: cover; display: block; }
.figure-caption { padding: 10px 14px; font-size: 12px; color: #64748b; line-height: 1.5;
                  border-top: 1px solid #e2e8f0; background: #fff; }
```

### Inline term highlights
```css
.term { background: #ede9fe; color: #5b21b6; padding: 1px 5px; border-radius: 4px; font-weight: 600; }
```

### Section headings
- `h2`: `border-bottom: 2px solid #f3f4f6`, flex + gap for emoji alignment, `margin: 36px 0 14px`
- Body text: `color: #374151`, `line-height: 1.8`

---

## 3. Typography — `app/layout.tsx`

Add Inter via `next/font/google`:
```ts
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
```
Apply `inter.variable` class to `<html>`. Update `tailwind.config.ts` to set `fontFamily.sans` to `var(--font-inter)`.

---

## 4. `components/ChapterContent.tsx`

Update prose classes:
- Remove `prose-gray`, use `prose` + explicit color overrides via CSS
- Set `max-w-none` (layout controls max-width)
- Line height, heading weights, link styles via CSS rather than Tailwind prose modifiers
- Pass `className` through for any per-page overrides

---

## 5. `components/Sidebar.tsx`

Visual-only redesign:
- Single `border-right: 1px solid #f0f0f0`, no other borders on the sidebar shell
- Subject group headers: `10px uppercase` muted label, `padding: 16px 12px 8px`
- Chapter items: `border-radius: 7px` hover (`bg-gray-50`), active (`bg-indigo-50`)
- Active state: indigo chapter number, indigo chapter name (`font-weight: 600`), small indigo dot on right
- Chapter number: monospace `11px`, muted gray (active → indigo)
- Sidebar header: app name + `{stdId} · {subjLabel}` breadcrumb in `12px` muted text

No routing, data, or prop changes.

---

## 6. Page Layout — `app/[stdId]/[subjId]/[chapterId]/page.tsx`

- Header: `bg-white/90 backdrop-blur-sm` instead of solid white
- Header left: stacked `breadcrumb` (12px muted) + `chapter title` (14px semibold)
- Header right: Search + ThemeToggle as `btn-ghost` style buttons
- Remove `PrintButton` from header (print deprioritised)
- Main content wrapper: `max-w-[720px] mx-auto px-9 py-10`

---

## 7. Files Changed Summary

| File | Change |
|------|--------|
| `lib/rehype-obsidian-callouts.ts` | Add `example`+`important` types, inject icon spans |
| `lib/rehype-figures.ts` | New — figure blockquote → styled figure-block |
| `lib/remark-highlights.ts` | New — `==term==` → `<mark class="term">` (remark plugin) |
| `lib/markdown.ts` | Wire up two new rehype plugins + one new remark plugin |
| `app/globals.css` | Replace callout CSS, add figure-block + term styles |
| `app/layout.tsx` | Add Inter font |
| `tailwind.config.ts` | Set `fontFamily.sans` to Inter variable |
| `components/ChapterContent.tsx` | Update prose classes |
| `components/Sidebar.tsx` | Visual redesign |
| `app/[stdId]/[subjId]/[chapterId]/page.tsx` | Header + layout tweaks, remove PrintButton |

---

## Out of Scope

- Dark mode callout colors (can be added later via `dark:` variants)
- Actual figure image files (pipeline supports them; images added separately per chapter)
- Mobile/responsive sidebar (separate task)
- Any changes to `app/page.tsx` (library grid page)
