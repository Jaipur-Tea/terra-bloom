import Specimen from "@/components/botanical/Specimen";

/**
 * Shared frame for privacy, terms and shipping. A narrow measure and nothing
 * decorative beyond a divider — these pages are read, not looked at.
 */
export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <div className="max-w-[62ch]">{children}</div>
        <Specimen
          kind="object"
          name="divider-sprig"
          className="mt-24 h-6 w-full max-w-[20rem] text-tb-gold"
        />
      </div>
    </section>
  );
}
