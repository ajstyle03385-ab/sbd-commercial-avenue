import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins: [
    "172.16.41.58",
    "172.16.41.58:3000",
    "localhost:3000",
    "127.0.0.1:3000",
  ],
};

export default nextConfig;
