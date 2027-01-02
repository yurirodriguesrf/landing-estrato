import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Link direto para o formulário do Raio-X; a abertura é feita em RaioXModal.
  async rewrites() {
    return [{ source: "/raio-x", destination: "/" }];
  },
};

export default nextConfig;
