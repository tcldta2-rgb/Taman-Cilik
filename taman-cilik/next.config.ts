import type { NextConfig } from "next";

// Kosong saat development lokal. Diisi otomatis oleh GitHub Actions
// (mis. "/nama-repo") agar situs berjalan di username.github.io/nama-repo.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
