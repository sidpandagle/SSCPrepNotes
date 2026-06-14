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
