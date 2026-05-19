import { Fragment, type ReactNode } from "react";

interface MathExpressionProps {
  value: string;
  className?: string;
}

export function MathExpression({ value, className }: MathExpressionProps) {
  return (
    <span className={className ? `math-expression ${className}` : "math-expression"} aria-label={value}>
      {formatMath(value)}
    </span>
  );
}

interface InlineMathTextProps {
  value: string;
  className?: string;
}

const INLINE_MATH_PATTERN =
  /T\(n\) = 2T\(n\/2\) \+ n log n|T\(n\) = 2T\(n\/2\) \+ n|Θ\(n log² n\)|Θ\(n log n\)|Θ\(n²\)|Θ\(n\)|f\(n\) = n log n|f\(n\) = n|a = 2|b = 2|n\^log_b\(a\)|n\^log_2\(2\)|n log n|n²|2ⁿ|f\(n\)/g;

export function InlineMathText({ value, className }: InlineMathTextProps) {
  const parts = value.split(INLINE_MATH_PATTERN);
  const matches = value.match(INLINE_MATH_PATTERN) ?? [];

  return (
    <span className={className}>
      {parts.map((part, index) => (
        <Fragment key={`${part}-${index}`}>
          {part}
          {index < matches.length ? <MathExpression value={matches[index]} /> : null}
        </Fragment>
      ))}
    </span>
  );
}

function formatMath(value: string) {
  const nodes: ReactNode[] = [];
  let index = 0;

  while (index < value.length) {
    const logPowerMatch = value.slice(index).match(/^log\^\(([^)]+)\)n/);
    if (logPowerMatch) {
      nodes.push(
        <span key={index}>
          log<sup>{logPowerMatch[1]}</sup> n
        </span>
      );
      index += logPowerMatch[0].length;
      continue;
    }

    const nLogMatch = value.slice(index).match(/^n\^log_([^()\s]+)\(([^)]+)\)/);
    if (nLogMatch) {
      nodes.push(
        <span key={index}>
          n<sup>log<sub>{nLogMatch[1]}</sub>({nLogMatch[2]})</sup>
        </span>
      );
      index += nLogMatch[0].length;
      continue;
    }

    const nPowerMatch = value.slice(index).match(/^n\^([A-Za-z0-9()+-]+)/);
    if (nPowerMatch) {
      nodes.push(
        <span key={index}>
          n<sup>{nPowerMatch[1]}</sup>
        </span>
      );
      index += nPowerMatch[0].length;
      continue;
    }

    nodes.push(value[index]);
    index += 1;
  }

  return nodes;
}
