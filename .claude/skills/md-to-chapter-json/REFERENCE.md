# Block Type Reference

Schema source of truth: `lib/content-schema.ts`

## Block Types

```
paragraph      { type, text }
heading        { type, level: 2|3, text }
callout        { type, variant, title, body }
formula        { type, label, latex }
scientist      { type, name, years, emoji, body }
solved_example { type, title?, question, given?: KV[], steps: Step[], answer }
table          { type, headers, rows, caption? }
exercise       { type, num, question }
figure         { type, num, caption, prompt }
ad_slot        { type }   ← never insert manually
```

## Markdown → Block Mapping

| Markdown element | Block type | Notes |
|---|---|---|
| `## Section` | `heading` level 2 | Keep emoji prefix if present |
| `### Subsection` | `heading` level 3 | |
| Plain paragraph | `paragraph` | |
| `> [!important]` | `callout` variant `important` | |
| `> [!info]` / `> [!abstract]` | `callout` variant `info` | |
| `> [!tip]` | `callout` variant `tip` | |
| `> [!note]` | `callout` variant `note` | |
| `> [!example]` / `> [!Try This]` | `callout` variant `example` | |
| `> [!question]` / "Use your brain power" / "Can you recall?" / "Think about it" | `callout` variant `question` | |
| `> [!summary]` | `callout` variant `summary` | Use for end-of-chapter key formulas |
| `$$...$$` display math | `formula` | `label` = context description; `latex` = inner math, backslashes doubled |
| Scientist info box | `scientist` | Extract name, years, emoji, bio body |
| Solved example | `solved_example` | `given` = KV pairs; `steps` = label+content; `answer` = final result string |
| Markdown table | `table` | `headers` + `rows` as string arrays |
| `> **Figure X.Y**` | `figure` | Write a descriptive `prompt` for the diagram |
| Exercise question | `exercise` | `num` = "Q1", "Q2a", etc. |

## Callout Variants

```
important  — laws, definitions, key results
info       — "Do you know?", scientist bios, background
tip        — ICT tips, exam tips
note       — side notes, caveats
example    — "Try This" activities
question   — brain power, recall, think about it
summary    — end-of-chapter formula reference
```

## Solved Example Structure

```json
{
  "type": "solved_example",
  "title": "Example 1 — Short description",
  "question": "Problem statement here.",
  "given": [
    { "key": "m₁", "value": "5 kg" },
    { "key": "G",  "value": "6.67 × 10⁻¹¹ N m² kg⁻²" }
  ],
  "steps": [
    { "label": "Step description", "content": "$F = G m_1 m_2 / r^2$" }
  ],
  "answer": "Final answer as plain string"
}
```

For multi-part problems (i, ii, iii), encode each part as a separate step with label `"(i) ..."`, `"(ii) ..."`, etc. Put all parts in a single `solved_example` block with a combined `answer` string.

## LaTeX Escaping in JSON

All `\` in LaTeX must become `\\` inside JSON strings:

| LaTeX | In JSON string |
|---|---|
| `\frac{a}{b}` | `\\frac{a}{b}` |
| `\times` | `\\times` |
| `\sqrt{x}` | `\\sqrt{x}` |
| `\text{N}` | `\\text{N}` |
| `\approx` | `\\approx` |
| `\propto` | `\\propto` |
| `\pi` | `\\pi` |
| `\Rightarrow` | `\\Rightarrow` |

Inline math in `paragraph` / `callout` body uses `$...$` notation and follows the same escaping rule.

## Figure Prompt Writing

Write the `prompt` field as a concise diagram description an illustrator could follow:
- Name all labelled elements
- Describe arrows and their directions
- Note any annotations or scale caveats
- Keep it one or two sentences

## Section Order Convention

Follow the markdown's section order exactly. Do not reorder for "logical" flow — the markdown is authoritative.
