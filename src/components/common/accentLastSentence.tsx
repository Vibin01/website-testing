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
