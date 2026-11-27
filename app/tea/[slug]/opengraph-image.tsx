import { ImageResponse } from "next/og";
import {
  CUP_BLOOM,
  CUP_BODY_PATHS,
  CUP_SPRIG_PATHS,
  CUP_VIEWBOX,
} from "@/components/brand/paths";
import { fromPrice, getProduct, products, type Accent } from "@/content/products";

export const dynamic = "force-static";
export const alt = "Terra Bloom herbal infusion";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT_PANEL: Record<Accent, string> = {
  lavender: "#DFDBF7",
  rose: "#F2DCDF",
  cream: "#EFE4CC",
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function TeaOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug) ?? products[0];
  const from = fromPrice(product);
  const accentBg = ACCENT_PANEL[product.accent];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#FAF7F0",
          padding: "40px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            border: "2px solid #C4A052",
            backgroundColor: "#FAF7F0",
          }}
        >
          <div
            style={{
              width: "340px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: accentBg,
              borderRight: "2px solid #C4A052",
            }}
          >
            <svg
              width="144"
              height="144"
              viewBox={CUP_VIEWBOX}
              fill="none"
              stroke="#6B1F35"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {[...CUP_BODY_PATHS, ...CUP_SPRIG_PATHS].map((d, i) => (
                <path key={i} d={d} />
              ))}
              {CUP_BLOOM.rotations.map((deg) => (
                <path
                  key={deg}
                  d={CUP_BLOOM.petal}
                  transform={deg ? `rotate(${deg} 100 44)` : undefined}
                />
              ))}
              <path d={CUP_BLOOM.centre} />
            </svg>

            <div
              style={{
                marginTop: "20px",
                fontSize: "16px",
                letterSpacing: "0.18em",
                color: "#6B1F35",
                fontFamily: "Georgia, serif",
              }}
            >
              TERRA BLOOM · JAIPUR
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "56px 64px",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                letterSpacing: "0.16em",
                color: "#8C6A25",
                fontFamily: "Georgia, serif",
              }}
            >
              HERBAL INFUSION · CAFFEINE-FREE
            </div>

            <div
              style={{
                marginTop: "20px",
                fontSize: "52px",
                lineHeight: 1.15,
                color: "#6B1F35",
                fontFamily: "Georgia, serif",
              }}
            >
              {product.name}
            </div>

            <div
              style={{
                width: "96px",
                height: "2px",
                backgroundColor: "#C4A052",
                marginTop: "28px",
                marginBottom: "28px",
              }}
            />

            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.5,
                color: "#1C1C1A",
                fontFamily: "Georgia, serif",
              }}
            >
              {product.tagline}
            </div>

            {from ? (
              <div
                style={{
                  display: "flex",
                  marginTop: "32px",
                  fontSize: "20px",
                  letterSpacing: "0.12em",
                  color: "#6B1F35",
                  fontFamily: "Georgia, serif",
                }}
              >
                {`From ${from} · Order on WhatsApp`}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
