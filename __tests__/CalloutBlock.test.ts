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
