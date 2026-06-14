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
