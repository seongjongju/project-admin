import type { ReactNode } from "react";

const URL_RE = /(https?:\/\/[^\s]+)/g;
const TRAILING = /[),.!?\]]+$/;

function splitTrailing(url: string) {
  const match = url.match(TRAILING);
  if (!match) return { href: url, tail: "" };
  const tail = match[0];
  return { href: url.slice(0, -tail.length), tail };
}

/** 메모 텍스트 안의 http/https URL을 새 창 링크로 바꾼다. */
export default function LinkifiedText({ text }: { text: string }) {
  const parts = text.split(URL_RE);
  const nodes: ReactNode[] = [];

  parts.forEach((part, index) => {
    if (index % 2 === 0) {
      if (part) nodes.push(part);
      return;
    }
    const { href, tail } = splitTrailing(part);
    if (/^https?:\/\//.test(href)) {
      nodes.push(
        <a
          key={`${index}-${href}`}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="break-all text-accent underline underline-offset-2"
        >
          {href}
        </a>,
      );
    } else {
      nodes.push(part);
      return;
    }
    if (tail) nodes.push(tail);
  });

  return <>{nodes}</>;
}
