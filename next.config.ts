import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Link direto para o formulário do Raio-X; a abertura é feita em RaioXModal.
  async rewrites() {
    return [{ source: "/raio-x", destination: "/" }];
  },
};

export default nextConfig;
