/** Bold arrow for the slideshow buttons; the "←"/"→" glyphs were too thin next to the "+" and text buttons. */
export function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      style={direction === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  );
}
