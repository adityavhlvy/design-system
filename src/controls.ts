// Square corners everywhere: the hex is the only non-rectangular shape on the
// site, so buttons stay plain rectangles. One primary per view. Every control
// on the site takes its classes from here so heights, borders, and focus match.
// Control borders use `mute`, not `line`: `line` is under 3:1 against `paper`
// (WCAG 1.4.11), so it is kept for dividers only.
const base =
  "group inline-flex h-11 items-center gap-2 px-5 text-sm font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50";

export const buttonClass = (variant: "primary" | "outline" | "inverse" = "primary") =>
  variant === "primary"
    ? `${base} bg-sea text-on-sea hover:bg-ink hover:text-paper`
    : variant === "inverse"
      ? `${base} bg-paper text-ink hover:bg-sea hover:text-on-sea`
      : `${base} border border-ink/80 text-ink hover:bg-ink hover:text-paper`;

/**
 * Icon-only control. 44 px square, the smallest touch target WCAG 2.5.5 allows,
 * so the header and every close button agree on one size.
 */
export const iconButtonClass =
  "grid size-11 place-items-center text-mute transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-50";

/** Text inputs, textareas, and the one native select. Keeps the global focus ring. */
export const fieldClass =
  "block h-11 w-full border border-mute bg-paper px-3 text-ink transition-colors placeholder:text-mute hover:border-ink focus:border-sea disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Toggle chips: filters, and the radio and checkbox choices in forms. When the
 * chip is a <label> around a visually hidden input, the ring follows the input,
 * so callers never add their own focus classes.
 */
export const chipClass = (active: boolean) =>
  `inline-flex h-11 cursor-pointer items-center border px-4 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-sea ${
    active ? "border-ink bg-ink text-paper" : "border-mute text-ink hover:border-ink"
  }`;
