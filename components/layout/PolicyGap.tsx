/**
 * A hole in the page where a binding commitment to a customer belongs.
 *
 * Deliberately loud. These blocks sit on the legal pages wherever a real
 * policy is required and the owner has not supplied one. Nothing here may be
 * softened into plausible-sounding placeholder text: a customer reading an
 * invented delivery window has been told something untrue by the business.
 *
 * Every one of these is listed in the session summary as a checklist.
 */
export default function PolicyGap({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="my-8 border-2 border-dashed border-tb-maroon bg-tb-rose/40 px-6 py-5"
    >
      <p className="smallcaps text-xs tracking-[0.16em] text-tb-maroon">
        Policy required — owner to supply
      </p>
      <p className="mt-2 text-base text-tb-ink">{children}</p>
    </div>
  );
}
