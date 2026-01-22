import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-bold text-foreground">About</h1>
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Monorepo Setup</CardTitle>
            <CardDescription>
              This is a TanStack Start app in a Turborepo monorepo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              This monorepo includes:
            </p>
            <ul className="mb-4 list-disc space-y-2 pl-6 text-muted-foreground">
              <li>TanStack Start for full-stack React</li>
              <li>oRPC for type-safe APIs</li>
              <li>Better Auth for authentication</li>
              <li>Tailwind CSS for styling</li>
              <li>BiomeJS for linting and formatting</li>
              <li>shadcn/ui components</li>
            </ul>
            <Button variant="default">Get Started</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
