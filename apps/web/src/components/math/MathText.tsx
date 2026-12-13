import katex from 'katex';
import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { cn } from '../game/cn';

interface MathTextProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathText({ latex, displayMode = false, className }: MathTextProps) {
  const html = useMemo(
    () =>
      katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        output: 'htmlAndMathml',
      }),
    [latex, displayMode],
  );

  if (displayMode) {
    return (
      <div
        className={cn('max-w-full overflow-x-auto py-1 text-text', className)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={cn('inline-block max-w-full align-middle', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
