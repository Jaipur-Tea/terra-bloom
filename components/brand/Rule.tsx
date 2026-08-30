/** A gold hairline. */
export default function Rule({ className = "" }: { className?: string }) {
  return (
    <hr className={`border-0 border-t border-tb-gold ${className}`.trim()} />
  );
}
