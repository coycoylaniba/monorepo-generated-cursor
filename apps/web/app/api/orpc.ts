import { appRouter } from "@repo/orpc/router";
import { createORPCClient } from "@orpc/client";

export const orpcClient = createORPCClient<typeof appRouter>({
  baseURL: "/api/orpc",
});
