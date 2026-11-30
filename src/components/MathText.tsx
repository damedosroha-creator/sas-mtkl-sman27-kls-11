import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'display'; value: string };

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  const len = input.length;

  while (i < len) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        segments.push({ kind: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        segments.push({ kind: 'inline', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    const nextDollar = input.indexOf('$', i);
    if (nextDollar === -1) {
      segments.push({ kind: 'text', value: input.slice(i) });
      break;
    } else {
      if (nextDollar > i) {
        segments.push({ kind: 'text', value: input.slice(i, nextDollar) });
      }
      // Handle escaped or unmatched trailing $
      if (nextDollar === len - 1) {
        segments.push({ kind: 'text', value: '$' });
        break;
      }
      i = nextDollar;
      // Check if there is a closing $
      const isDouble = input[i + 1] === '$';
      const searchFrom = isDouble ? i + 2 : i + 1;
      const closing = input.indexOf(isDouble ? '$$' : '$', searchFrom);
      if (closing === -1) {
        segments.push({ kind: 'text', value: input.slice(i) });
        break;
      }
    }
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const renderedNodes = useMemo(() => {
    const segments = parseMathSegments(text);
    return segments.map((seg, idx) => {
      if (seg.kind === 'text') {
        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      }
      try {
        const html = katex.renderToString(seg.value, {
          displayMode: seg.kind === 'display',
          throwOnError: false,
          strict: false,
        });
        if (seg.kind === 'display') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto max-w-full"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="inline-block align-baseline max-w-full"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      }
    });
  }, [text]);

  return <span className={className}>{renderedNodes}</span>;
};
