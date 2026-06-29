import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  output: "standalone",
  // Payload + drizzle + sqlite native deps must not be bundled — keep them as
  // external server-side packages so their native binaries / READMEs aren't
  // treated as modules by Turbopack.
  serverExternalPackages: [
    "@libsql/client",
    "@libsql/hrana-client",
    "@libsql/isomorphic-fetch",
    "@libsql/isomorphic-ws",
    "drizzle-orm",
    "drizzle-kit",
    "libsql",
    "esbuild",
    "esbuild-register",
  ],
};

export default withPayload(nextConfig);
