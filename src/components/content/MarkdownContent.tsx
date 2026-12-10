import React from 'react';
import Link from 'next/link';

interface MarkdownContentProps {
  content: string;
}

const INLINE_TOKEN_RE = /(!?\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  );
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(INLINE_TOKEN_RE);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (!part) return null;

    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const splitAt = part.indexOf('](');
      const label = part.slice(1, splitAt);
      const href = part.slice(splitAt + 2, -1).trim();
      const inner = renderInline(label, `${key}-lnk`);

      if (!isSafeHref(href)) {
        return <React.Fragment key={key}>{inner}</React.Fragment>;
      }
      if (href.startsWith('/') || href.startsWith('#')) {
        return (
          <Link
            key={key}
            href={href}
            className="text-[var(--color-primary)] font-semibold underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary-hover)] transition-colors"
          >
            {inner}
          </Link>
        );
      }
      return (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--color-primary)] font-semibold underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary-hover)] transition-colors"
        >
          {inner}
        </a>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={key} className="font-bold text-heading">
          {renderInline(part.slice(2, -2), `${key}-b`)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={key} className="italic">
          {renderInline(part.slice(1, -1), `${key}-i`)}
        </em>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={key} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-mono">
          {part.slice(1, -1)}
        </code>
      );
    }

    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let tableHeaders: string[] = [];
  let listMode: 'ul' | 'ol' | null = null;
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (!listMode || listItems.length === 0) {
      listMode = null;
      listItems = [];
      return;
    }
    const items = listItems.map((item, idx) => (
      <li key={`${key}-${idx}`} className="text-sm sm:text-base text-slate-700 leading-relaxed">
        {renderInline(item, `${key}-li-${idx}`)}
      </li>
    ));
    elements.push(
      listMode === 'ul' ? (
        <ul key={key} className="my-3 ml-5 list-disc space-y-1.5">
          {items}
        </ul>
      ) : (
        <ol key={key} className="my-3 ml-5 list-decimal space-y-1.5">
          {items}
        </ol>
      )
    );
    listMode = null;
    listItems = [];
  };

  const flushTable = (key: string) => {
    if (tableHeaders.length > 0) {
      elements.push(
        <div key={key} className="my-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
            <thead className="bg-slate-100 font-bold text-slate-800">
              <tr>
                {tableHeaders.map((th, i) => (
                  <th key={i} className="px-4 py-3 text-left">
                    {renderInline(th.trim(), `${key}-th-${i}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-slate-700">
                      {renderInline(cell.trim(), `${key}-td-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    inTable = false;
    tableHeaders = [];
    tableRows = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (line.startsWith('|') && line.endsWith('|')) {
      flushList(`list-before-table-${i}`);
      const cells = line.split('|').slice(1, -1);
      if (!inTable) {
        inTable = true;
        tableHeaders = cells;
      } else if (cells.every((c) => /^[\s:-]+$/.test(c))) {
        continue;
      } else {
        tableRows.push(cells);
      }
      continue;
    } else if (inTable) {
      flushTable(`table-${i}`);
    }

    if (!line) {
      flushList(`list-blank-${i}`);
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (listMode !== 'ul') flushList(`list-switch-${i}`);
      listMode = 'ul';
      listItems.push(line.replace(/^[-*]\s+/, ''));
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      if (listMode !== 'ol') flushList(`list-switch-${i}`);
      listMode = 'ol';
      listItems.push(line.replace(/^\d+\.\s+/, ''));
      continue;
    }

    flushList(`list-before-block-${i}`);

    if (line.startsWith('# ')) {
      elements.push(
        <h2 key={i} className="text-xl sm:text-2xl font-extrabold text-heading mt-8 mb-3 tracking-tight">
          {renderInline(line.slice(2), `h2a-${i}`)}
        </h2>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-xl sm:text-2xl font-bold text-heading mt-8 mb-3 tracking-tight border-b border-slate-100 pb-2">
          {renderInline(line.slice(3), `h2-${i}`)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-base sm:text-lg font-bold text-primary mt-6 mb-2">
          {renderInline(line.slice(4), `h3-${i}`)}
        </h3>
      );
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote key={i} className="my-4 pl-4 border-l-4 border-[var(--color-primary)]/40 text-sm sm:text-base text-slate-700 italic">
          {renderInline(line.slice(2), `bq-${i}`)}
        </blockquote>
      );
    } else if (line === '---') {
      elements.push(<hr key={i} className="my-8 border-slate-200" />);
    } else {
      elements.push(
        <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed my-3">
          {renderInline(line, `p-${i}`)}
        </p>
      );
    }
  }

  if (inTable) flushTable('table-end');
  flushList('list-end');

  return <div className="article-body prose prose-slate max-w-none">{elements}</div>;
}
