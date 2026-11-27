import { ImageResponse } from "next/og";
import {
  CUP_BLOOM,
  CUP_BODY_PATHS,
  CUP_SPRIG_PATHS,
  CUP_VIEWBOX,
  FILIGREE_PATHS,
  FILIGREE_VIEWBOX,
} from "@/components/brand/paths";

export const dynamic = "force-static";
export const alt = "Terra Bloom — Botanical teas and herbal infusions, Jaipur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF7F0",
          padding: "48px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #C4A052",
            padding: "40px 64px",
          }}
        >
          <svg
            width="120"
            height="120"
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
              display: "flex",
              marginTop: "28px",
              fontSize: "64px",
              letterSpacing: "0.18em",
              color: "#6B1F35",
              fontFamily: "Georgia, serif",
            }}
          >
            TERRA BLOOM
          </div>

          <svg
            width="320"
            height="20"
            viewBox={FILIGREE_VIEWBOX}
            fill="none"
            stroke="#C4A052"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginTop: "20px" }}
          >
            {FILIGREE_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </svg>

          <div
            style={{
              marginTop: "24px",
              fontSize: "24px",
              color: "#1C1C1A",
              fontFamily: "Georgia, serif",
            }}
          >
            Botanical teas and herbal infusions, Jaipur
          </div>

          <div
            style={{
              marginTop: "12px",
              fontSize: "18px",
              letterSpacing: "0.14em",
              color: "#8C6A25",
              fontFamily: "Georgia, serif",
            }}
          >
            WHOLE DRIED FLOWERS · CAFFEINE-FREE
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
