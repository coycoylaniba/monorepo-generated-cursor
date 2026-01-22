import { createRouter } from "@orpc/server";

export const router = createRouter();

// Example procedure - remove and add your own
export const appRouter = router.router({
  hello: router
    .procedure()
    .handler(async () => {
      return {
        message: "Hello from oRPC!",
      };
    }),
});

export type AppRouter = typeof appRouter;
