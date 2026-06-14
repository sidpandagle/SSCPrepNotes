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
    case 'paragraph':      return <ParagraphBlock     key={key} block={block} />;
    case 'heading':        return <HeadingBlock       key={key} block={block} />;
    case 'callout':        return <CalloutBlock       key={key} block={block} />;
    case 'formula':        return <FormulaBlock       key={key} block={block} />;
    case 'scientist':      return <ScientistBlock     key={key} block={block} />;
    case 'solved_example': return <SolvedExampleBlock key={key} block={block} />;
    case 'table':          return <TableBlock         key={key} block={block} />;
    case 'exercise':       return <ExerciseBlock      key={key} block={block} />;
    case 'figure':         return <FigureBlock        key={key} block={block} />;
    case 'ad_slot':        return <AdSlotBlock        key={key} />;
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
