import { defineConfig } from "vinxi";
import { appConfig } from "./app.config";

export default defineConfig({
  ...appConfig,
  routers: [
    {
      name: "server",
      type: "http",
      handler: "./app/server.tsx",
      target: "server",
    },
    {
      name: "client",
      type: "spa",
      handler: "./app/client.tsx",
      target: "browser",
    },
  ],
});
