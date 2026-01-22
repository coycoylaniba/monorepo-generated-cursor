import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function Nav() {
  return (
    <nav className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold text-foreground">
            TanStack Start
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link to="/">Home</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/about">About</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
