"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "3rem 1.5rem",
          backgroundColor: "#faf7f0",
          color: "#1c1c1a",
          fontFamily: "Georgia, 'Times New Roman', serif",
          lineHeight: 1.7,
        }}
      >
        <title>Error — Terra Bloom</title>
        <main style={{ maxWidth: "36rem", textAlign: "center" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "2.25rem",
              fontWeight: 300,
              color: "#6b1f35",
              letterSpacing: "0.02em",
            }}
          >
            Something went wrong
          </h1>
          <p style={{ marginTop: "1.25rem", fontSize: "1.125rem" }}>
            The site ran into an unexpected problem. You can try loading it
            again, or return home.
          </p>
          <div
            style={{
              marginTop: "2.5rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                backgroundColor: "#6b1f35",
                color: "#faf7f0",
                border: "none",
                borderRadius: "2px",
                padding: "0.875rem 2rem",
                fontSize: "1rem",
                fontFamily: "inherit",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-error replaces the root layout, so full document navigation is needed to recover */}
            <a
              href="/"
              style={{
                color: "#6b1f35",
                textDecoration: "underline",
                textDecorationColor: "#c4a052",
                textUnderlineOffset: "0.35rem",
              }}
            >
              Back to the home page
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
