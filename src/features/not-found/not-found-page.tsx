import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { routes } from "@/config/site";

export function NotFoundPage() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">This page doesn’t exist</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The link may be old, or the address mistyped.
      </p>
      <Button asChild className="mt-8">
        <Link to={routes.home}>
          <ArrowLeft />
          Back to the home page
        </Link>
      </Button>
    </section>
  );
}
