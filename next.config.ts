import type { NextConfig } from "next";

// Basic browser security headers, sent with every page.
const securityHeaders = [
  // Don't let the browser guess file types
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Only this site may embed its own pages (Usage Pace runs in a same-site frame)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Share only the site name, not the full address, when visitors click away
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Switch off browser features this site never uses
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
