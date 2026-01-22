import { defineConfig } from "@tanstack/start/config";
import { vitePlugin } from "@tanstack/start/vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  vite: {
    plugins: [
      react(),
      vitePlugin({
        routesDirectory: "./app/routes",
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./app"),
      },
    },
  },
  server: {
    preset: "node-server",
  },
});
