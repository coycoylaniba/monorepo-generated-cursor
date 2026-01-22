import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-bold text-foreground">
          Welcome to TanStack Start
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          A monorepo with oRPC, Better Auth, Tailwind, and BiomeJS
        </p>
        <div className="mb-6 rounded-lg border border-border bg-card p-6">
          <h2 className="mb-2 text-2xl font-semibold text-card-foreground">
            Features
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>TanStack Start for full-stack React</li>
            <li>oRPC for type-safe APIs</li>
            <li>Better Auth for authentication</li>
            <li>Tailwind CSS for styling</li>
            <li>BiomeJS for linting and formatting</li>
            <li>shadcn/ui components (ready to use)</li>
          </ul>
        </div>
        <div className="flex gap-4">
          <Button asChild>
            <Link to="/about">Learn More</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
