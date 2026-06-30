import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import nitroVitePlugin from "nitro/vite";

// Standard Vite/TanStack Start configuration (Lovable-specific tooling removed).
// Deploys to Cloudflare Pages via the "cloudflare-pages" Nitro preset.
export default defineConfig({
  server: {
    port: 5173,
  },
  plugins: [
    tsConfigPaths({
      projects: ["./tsconfig.json"],
    }),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
    }),
    nitroVitePlugin({
      preset: "cloudflare-pages",
    }),
    viteReact(),
  ],
  build: {
    sourcemap: false,
  },
});
