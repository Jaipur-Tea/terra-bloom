import { FILIGREE_PATHS, FILIGREE_VIEWBOX } from "./paths";

/** Gold ornamental divider. Decorative only, so it is hidden from assistive
 *  technology. Gold never carries text — CLAUDE.md §3. */
export default function Filigree({ className }: { className?: string }) {
  return (
    <svg
      viewBox={FILIGREE_VIEWBOX}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {FILIGREE_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
