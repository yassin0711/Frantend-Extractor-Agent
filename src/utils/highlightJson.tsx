import type { ReactNode } from "react";

const TOKEN_PATTERN =
  /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false)\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;

function classifyToken(token: string): string {
  if (token.startsWith('"')) {
    return token.trimEnd().endsWith(":")
      ? "text-sky-400 dark:text-sky-300"
      : "text-emerald-400 dark:text-emerald-300";
  }
  if (token === "true" || token === "false") {
    return "text-amber-400 dark:text-amber-300";
  }
  if (token === "null") {
    return "text-rose-400 dark:text-rose-300";
  }
  return "text-purple-400 dark:text-purple-300";
}

/** Tokenizes a JSON string into colored spans, avoiding any HTML injection risk. */
export function highlightJson(json: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  TOKEN_PATTERN.lastIndex = 0;
  while ((match = TOKEN_PATTERN.exec(json)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <span key={key++}>{json.slice(lastIndex, match.index)}</span>,
      );
    }
    nodes.push(
      <span key={key++} className={classifyToken(match[0])}>
        {match[0]}
      </span>,
    );
    lastIndex = TOKEN_PATTERN.lastIndex;
  }

  if (lastIndex < json.length) {
    nodes.push(<span key={key}>{json.slice(lastIndex)}</span>);
  }

  return nodes;
}
