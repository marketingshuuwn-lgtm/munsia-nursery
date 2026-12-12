import type { NextConfig } from "next";

// NEXT_STATIC_EXPORT=1 npm run build → static export into out/ (for publishing
// as a fully static site). Without it the regular server build is produced.
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const } : {}),
  // Tailwind CSS v4 via the Turbopack integration.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  // Allow the sandbox preview gateway (it sends an external Host header).
  allowedDevOrigins: [
    "preview-chat-272bb41b-83ac-41b6-a262-b09b043724a9.space-z.ai",
    "localhost",
  ],
  images: {
    formats: ["image/webp"],
    // Static export has no runtime image optimizer; the source images are
    // already resized and compressed at build time.
    ...(isStaticExport ? { unoptimized: true } : {}),
  },
};

export default nextConfig;
