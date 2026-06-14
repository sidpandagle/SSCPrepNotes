import React from 'react';
import katex from 'katex';

const TOKEN_RE = /(\*\*[^*]+\*\*|\*[^*]+\*|\$\$[^$]+\$\$|\$[^$]+\$)/g;

function renderTokens(text: string, keyPrefix: string) {
  const parts = text.split(TOKEN_RE).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('$$') && part.endsWith('$$')) {
      const html = katex.renderToString(part.slice(2, -2), { throwOnError: false, displayMode: true });
      return <div key={key} className="my-2 overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />;
    }
    if (part.startsWith('$') && part.endsWith('$')) {
      const html = katex.renderToString(part.slice(1, -1), { throwOnError: false });
      return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />;
    }
    const lines = part.split('\n');
    return (
      <span key={key}>
        {lines.map((line, li) => (
          <React.Fragment key={li}>
            {li > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </span>
    );
  });
}

export function Inline({ text }: { text: string }) {
  const paragraphs = text.split(/\n\s*\n/);
  if (paragraphs.length === 1) {
    return <>{renderTokens(text, 'p0')}</>;
  }
  return (
    <>
      {paragraphs.map((para, pi) => (
        <div key={pi} className={pi > 0 ? 'mt-2' : undefined}>
          {renderTokens(para, `p${pi}`)}
        </div>
      ))}
    </>
  );
}
