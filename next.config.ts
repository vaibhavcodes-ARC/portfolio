import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Optimization flags */
  productionBrowserSourceMaps: true,
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  
  /* Image optimization */
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  /* Turbopack configuration for Next.js 16 */
  turbopack: {},

  /* Security and performance headers */
  headers: async () => {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "geolocation=(), microphone=(), camera=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://api.fontshare.com https://fonts.googleapis.com; font-src 'self' https://api.fontshare.com https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; connect-src 'self' https://api.fontshare.com;",
          }
        ],
      },
    ];
  },

  /* Experimental features for better performance */
  experimental: {
    optimizePackageImports: ["react-icons/si", "lucide-react", "framer-motion"],
  },
};

export default nextConfig;
