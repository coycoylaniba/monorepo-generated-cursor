import { getRouterManifest } from "@tanstack/start/router-manifest";
import { createRouter } from "@tanstack/start/router";
import { StartServer } from "@tanstack/start/server";
import { createServer } from "vinxi/server";
import { routeTree } from "./routeTree.gen";
import { appRouter, createORPCHandler } from "@repo/orpc";
import { auth } from "@repo/better-auth";
import { toNodeHandler } from "better-auth/node";

const routerManifest = getRouterManifest();
const router = createRouter({
  routeTree,
  routerManifest,
});

const orpcHandler = createORPCHandler({
  router: appRouter,
});

const authHandler = toNodeHandler(auth);

export default createServer({
  fetch: async (request) => {
    const url = new URL(request.url);
    
    // Handle oRPC API routes
    if (url.pathname.startsWith("/api/orpc")) {
      return orpcHandler(request);
    }
    
    // Handle Better Auth API routes
    if (url.pathname.startsWith("/api/auth")) {
      return authHandler(request);
    }
    
    // Handle TanStack Start routes
    const server = new StartServer({ router });
    return server.fetch(request);
  },
});
