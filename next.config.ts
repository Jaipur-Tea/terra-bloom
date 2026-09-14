import type { NextConfig } from "next";

/**
 * Content Security Policy.
 *
 * `script-src 'unsafe-inline'` is a deliberate trade, not an oversight. Next
 * streams the RSC payload in inline <script> tags; under `script-src 'self'`
 * the browser blocks them and the page never hydrates. Nonces would fix that
 * only by rendering every route dynamically, and static prerendering is worth
 * more to this site than the margin it would buy — there is no user input, no
 * form, and no third-party script to protect against.
 *
 * `style-src 'unsafe-inline'` is required by server-rendered style attributes
 * (entrance states, accent colour-mix backgrounds, colour-shift properties).
 *
 * Everything else is as strict as the site allows.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "frame-src 'none'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  // No `preload`: that commits the whole domain and is the owner's call once
  // the production domain is settled.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // frame-ancestors covers modern browsers; this covers older ones.
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    // Production only: `next dev` relies on eval for Fast Refresh, which this
    // policy would block.
    if (process.env.NODE_ENV !== "production") return [];
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
