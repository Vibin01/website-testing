import type { ReactNode } from "react";

const SENTENCE_SPLIT_REGEX = /(?<=\.)\s+(?=[A-Z])/;

/**
 * Splits multi-sentence headings on sentence boundaries (`.` followed by a
 * capital letter) and highlights the final sentence in the primary brand color.
 */
export function accentLastSentence(
  text: ReactNode,
  options?: { block?: boolean; accentClass?: string }
): ReactNode {
  if (typeof text !== "string") return text;

  const parts = text.split(SENTENCE_SPLIT_REGEX);
  if (parts.length <= 1) return text;

  const block = options?.block ?? false;
  const accentClass = options?.accentClass ?? "text-[#0668E1]";
  const lastIndex = parts.length - 1;

  if (block) {
    return parts.map((part, i) => (
      <span
        key={i}
        className={i === lastIndex ? `block ${accentClass}` : "block"}
      >
        {part}
      </span>
    ));
  }

  return (
    <>
      {parts.slice(0, lastIndex).join(" ")}{" "}
      <span className={accentClass}>{parts[lastIndex]}</span>
    </>
  );
}

/**
 * Highlights the final sentence for multi-sentence headings, or the last N
 * words for single-sentence headings.
 */
export function accentClosingTitle(
  text: ReactNode,
  options?: { wordCount?: number; accentClass?: string }
): ReactNode {
  if (typeof text !== "string") return text;

  const parts = text.split(SENTENCE_SPLIT_REGEX);
  const accentClass = options?.accentClass ?? "text-[#0668E1]";
  if (parts.length > 1) {
    const lastIndex = parts.length - 1;
    return (
      <>
        {parts.slice(0, lastIndex).join(" ")}{" "}
        <span className={accentClass}>{parts[lastIndex]}</span>
      </>
    );
  }

  const words = text.trim().split(/\s+/);
  const count = options?.wordCount ?? 2;
  if (words.length <= count) return text;
  const splitAt = words.length - count;
  return (
    <>
      {words.slice(0, splitAt).join(" ")}{" "}
      <span className={accentClass}>{words.slice(splitAt).join(" ")}</span>
    </>
  );
}
