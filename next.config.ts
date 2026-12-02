import type { NextConfig } from "next";

// Fail a Vercel build early, with a clear message, if the API address is
// missing or is not https. NEXT_PUBLIC_ variables are baked in at build time,
// so a site built without it would silently call localhost.
if (process.env.VERCEL) {
  const api = process.env.NEXT_PUBLIC_API_URL ?? "";

  if (!/^https:\/\/[^/]+/i.test(api)) {
    throw new Error(
      "NEXT_PUBLIC_API_URL must be set in Vercel (Settings > Environment Variables) " +
        "to your API's https:// address with no trailing slash, for example " +
        "https://ecotrack-api.onrender.com. Add it, then redeploy.",
    );
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
