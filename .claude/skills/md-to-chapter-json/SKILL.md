---
name: md-to-chapter-json
description: Converts a chapter markdown file into the project's JSON content format (content/std10/sci/chXX.json). Use when the user provides a markdown file path and asks to fill in, populate, or generate the chapter JSON.
---

# MD → Chapter JSON

Converts a chapter `.md` file into a fully populated `chXX.json` block array.

## Quick Start

User says something like:
> "@markdown/Ch03_Work.md — fill in the JSON"

1. Read the markdown file
2. Read `lib/content-schema.ts` to confirm current block types
3. Find the target JSON at `content/std10/sci/chXX.json` (match chapter number from filename)
4. Write the full `blocks` array — see [REFERENCE.md](REFERENCE.md) for mapping rules

## Workflow

- [ ] Read the markdown file
- [ ] Read `lib/content-schema.ts`
- [ ] Read the existing `chXX.json` (to preserve `title`, `num`, `subject`, `grade`, `emoji`, `topics`)
- [ ] Map every markdown section to JSON blocks (see REFERENCE.md)
- [ ] Write the complete JSON file

## Rules

**Preserve top-level fields** — keep `title`, `num`, `subject`, `grade`, `emoji`, `topics` from the existing file. Only replace `blocks`.

**Coverage** — every section heading, definition, formula, solved example, figure, table, callout, and exercise in the markdown must appear as a block. Do not summarize or drop content.

**LaTeX** — all backslashes in LaTeX strings must be doubled (`\frac` → `\\frac`) because they live inside JSON strings.

**ad_slot** — do NOT manually insert `ad_slot` blocks; the `BlockRenderer` auto-injects them every 15 content blocks.

**Callout body newlines** — use `\n` for line breaks inside `body` strings.

**Questions** — "Use your brain power", "Can you recall?", "Think about it", "Can you tell?" → `callout` with `variant: "question"`.
