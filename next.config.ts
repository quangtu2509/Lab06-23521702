import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // TypeScript có thể chưa nhận diện được property này do nó đang là experimental
    // @ts-ignore
    reactCompiler: true,
  },
};

export default nextConfig;
