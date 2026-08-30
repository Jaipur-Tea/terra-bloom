/**
 * Checkpoint 1 — foundation review page.
 * Palette, type scale and the placeholder cup mark. Nothing else.
 * This file is replaced by the Home page in Stage 4.
 */
import Image from "next/image";
import { colorTokens, typeSteps } from "@/lib/tokens";
import { contrast, verdict } from "@/lib/contrast";
import Link from "next/link";
import AccentWash from "@/components/motion/AccentWash";
import { accentVar } from "@/content/products";

const PAPER = "#FAF7F0";
const INK = "#1C1C1A";
const MAROON = "#6B1F35";

const accentChecks = [
  { label: "Ink on Lavender", fg: INK, bg: "#C7C0F0" },
  { label: "Maroon on Lavender", fg: MAROON, bg: "#C7C0F0" },
  { label: "Ink on Cream", fg: INK, bg: "#F5EFE3" },
  { label: "Maroon on Cream", fg: MAROON, bg: "#F5EFE3" },
  { label: "Ink on Rose", fg: INK, bg: "#E8C4C8" },
  { label: "Maroon on Rose", fg: MAROON, bg: "#E8C4C8" },
  { label: "Ink on Paper", fg: INK, bg: PAPER },
  { label: "Maroon on Paper", fg: MAROON, bg: PAPER },
  { label: "Paper on Maroon (CTA)", fg: PAPER, bg: MAROON },
  { label: "Gold on Paper", fg: "#C4A052", bg: PAPER },
];

function Ratio({ fg, bg }: { fg: string; bg: string }) {
  const r = contrast(fg, bg);
  const v = verdict(r);
  return (
    <span className="smallcaps text-xs">
      {r.toFixed(2)}:1 · {v}
    </span>
  );
}

export default function FoundationPage() {
  return (
    <div className="mx-auto max-w-[72rem] px-6 pt-28 pb-16 md:px-10 md:pt-32 md:pb-24">
      <AccentWash color={accentVar.cream} />
      <header className="mb-16">
        <p className="smallcaps text-xs text-tb-ink/70">Checkpoint 1</p>
        <p className="mt-1 text-base">
          <Link href="/shell-preview" className="tb-link text-tb-maroon">
            Shell preview
          </Link>
        </p>
        <h1 className="mt-2 text-3xl">Foundation</h1>
        <p className="measure mt-4 text-base text-tb-ink/80">
          The seven colour tokens, the seven type steps and the placeholder cup
          mark. Tailwind&rsquo;s own colour and size scales are reset to{" "}
          <code className="text-xs">initial</code>, so nothing outside this page
          exists to use.
        </p>
      </header>

      {/* -- palette --------------------------------------------------- */}
      <section aria-labelledby="palette" className="mb-20">
        <h2 id="palette" className="text-xl">
          Palette
        </h2>
        <hr className="mt-4 mb-8 border-0 border-t border-tb-gold" />
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {colorTokens.map((t) => (
            <li key={t.name}>
              <div
                className="h-24 w-full rounded-sm border border-tb-ink/15"
                style={{ backgroundColor: t.hex }}
              />
              <p className="smallcaps mt-3 text-xs text-tb-maroon">{t.name}</p>
              <p className="text-xs text-tb-ink/70">{t.hex.toUpperCase()}</p>
              <p className="mt-1 text-xs text-tb-ink/70">{t.role}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* -- contrast -------------------------------------------------- */}
      <section aria-labelledby="contrast" className="mb-20">
        <h2 id="contrast" className="text-xl">
          Contrast, measured
        </h2>
        <hr className="mt-4 mb-8 border-0 border-t border-tb-gold" />
        <p className="measure mb-8 text-base text-tb-ink/80">
          Accents never carry text contrast on their own. Every pairing the site
          will actually use is computed here rather than assumed.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {accentChecks.map((c) => (
            <li
              key={c.label}
              className="flex items-center justify-between gap-4 rounded-sm border border-tb-ink/15 px-4 py-3"
              style={{ backgroundColor: c.bg, color: c.fg }}
            >
              <span className="text-base">{c.label}</span>
              <Ratio fg={c.fg} bg={c.bg} />
            </li>
          ))}
        </ul>
        <p className="measure mt-6 text-xs text-tb-ink/70">
          Gold on paper fails AA. That is expected and matches the constitution:
          gold is a hairline and filigree colour, never a text colour.
        </p>
      </section>

      {/* -- type ------------------------------------------------------ */}
      <section aria-labelledby="type" className="mb-20">
        <h2 id="type" className="text-xl">
          Type scale
        </h2>
        <hr className="mt-4 mb-8 border-0 border-t border-tb-gold" />
        <ul className="space-y-8">
          {typeSteps.map((s) => (
            <li
              key={s.cls}
              className="border-b border-tb-ink/10 pb-8 last:border-0"
            >
              <p className="smallcaps mb-3 text-xs text-tb-ink/70">
                {s.cls} · {s.rem}rem · {s.rem * 16}px ·{" "}
                {s.family === "display" ? "Cormorant Garamond 300" : "Lora 400"}{" "}
                · {s.use}
              </p>
              <p
                className={`${s.cls} ${
                  s.family === "display"
                    ? "font-display font-light text-tb-maroon"
                    : "font-body text-tb-ink"
                }`}
                style={s.family === "display" ? { letterSpacing: "0.02em" } : undefined}
              >
                Butterfly pea, steeped
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <p className="smallcaps mb-3 text-xs text-tb-ink/70">
            Body at 68ch measure, 1.7 line-height
          </p>
          <p className="measure text-base">
            Steeped, it gives up a colour closer to ink than to anything else
            you are likely to pour. Add a squeeze of lemon and the cup turns,
            blue to violet to pink, in a few seconds. It is a change in
            acidity, and it is the reason most people meet this flower in the
            first place.
          </p>
        </div>
      </section>

      {/* -- mark ------------------------------------------------------ */}
      <section aria-labelledby="mark">
        <h2 id="mark" className="text-xl">
          Placeholder mark
        </h2>
        <hr className="mt-4 mb-8 border-0 border-t border-tb-gold" />
        <div className="flex flex-wrap items-end gap-12">
          <figure className="text-tb-ink">
            <Image
              src="/brand/cup.svg"
              alt="Line-drawn footed teacup with botanical sprigs"
              width={200}
              height={200}
              unoptimized
              priority
            />
            <figcaption className="smallcaps mt-3 text-xs text-tb-ink/70">
              /public/brand/cup.svg · 200×200
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/brand/logo.svg"
              alt="Terra Bloom logo: line-drawn teacup above the wordmark"
              width={260}
              height={182}
              unoptimized
              priority
            />
            <figcaption className="smallcaps mt-3 text-xs text-tb-ink/70">
              /public/brand/logo.svg · 400×280
            </figcaption>
          </figure>
        </div>
        <p className="measure mt-6 text-xs text-tb-ink/70">
          Both are stubs at the final paths and viewBoxes. Every path is an
          unfilled stroke, so the real ink asset drops in and the stroke-draw
          animation works with no code change.
        </p>
      </section>
    </div>
  );
}
