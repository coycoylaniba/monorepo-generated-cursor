import { getRouterManifest } from "@tanstack/start/router-manifest";
import { createRouter } from "@tanstack/start/router";
import { createRouterHistory } from "@tanstack/react-router";
import { hydrateRoot } from "react-dom/client";
import { StartClient } from "@tanstack/start";
import { routeTree } from "./routeTree.gen";

const routerManifest = getRouterManifest();
const router = createRouter({
  routeTree,
  routerManifest,
  history: createRouterHistory(),
});

hydrateRoot(
  document.getElementById("root")!,
  <StartClient router={router} />,
);
