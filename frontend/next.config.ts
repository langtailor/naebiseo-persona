import type { NextConfig } from "next";

// Persona 단독 실행용 설정. naebiseo 본체의 next.config.ts 로는 머지하지 않는다.
const nextConfig: NextConfig = {
  async rewrites() {
    const personaUrl = process.env.PERSONA_API_URL ?? "http://127.0.0.1:8081";
    return [{ source: "/api/persona/:path*", destination: `${personaUrl}/:path*` }];
  },
};

export default nextConfig;
