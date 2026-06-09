import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prototip aşaması: lint build'i bloklamasın. Tip kontrolü açık kalır.
  eslint: { ignoreDuringBuilds: true },
  // Desktop'taki diğer lockfile'lar workspace kökünü şaşırtmasın.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
