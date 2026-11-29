import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/perfil": ["./content/chatbot/**/*"],
  },
};

export default nextConfig;
