import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [320, 420, 480, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 100],
    loader: "custom",
    loaderFile: "./src/cloudinaryLoader.ts",
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      "react-icons",
      "lucide-react",
      "framer-motion",
      "sonner",
    ],
  },
  async redirects() {
    return [
      {
        source: "/cocina/modulares",
        destination: "/cocina",
        permanent: true,
      },
      {
        source: "/cocina/auxiliares",
        destination: "/cocina",
        permanent: true,
      },
      {
        source: "/cocina/cocina-a-medida",
        destination: "/cocina",
        permanent: true,
      },
      {
        source: "/dormitorio/closets",
        destination: "/closets",
        permanent: true,
      },
    ];
  },
  compress: true,
};

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})(nextConfig);
