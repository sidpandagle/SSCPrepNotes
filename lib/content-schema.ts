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
