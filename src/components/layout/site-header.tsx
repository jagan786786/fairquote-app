import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

import { Button } from "@/components/ui/button";
import { appLinks, routes, sectionNav } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const links = [
  ...sectionNav,
  { id: "methodology", href: routes.methodology, label: "Methodology" },
];
const sectionIds = sectionNav.map((section) => section.id);

export function SiteHeader() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  // The phone menu belongs to the page it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === location.key;
  const section = useActiveSection(sectionIds, location.pathname);
  const current = location.pathname === routes.methodology ? "methodology" : section;
  const currentOf = (id: string) =>
    id !== current ? undefined : id === "methodology" ? "page" : "location";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-card/90 backdrop-blur-md transition-shadow duration-300 supports-[backdrop-filter]:bg-card/80",
        scrolled && "shadow-[0_1px_12px_-6px_rgb(16_34_61/0.18)]",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              aria-current={currentOf(item.id)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current]:bg-accent aria-[current]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href={appLinks.signIn}>Sign in</a>
          </Button>
          <Button asChild size="sm" className="hidden shadow-sm min-[22.5rem]:inline-flex">
            <a href={appLinks.calculator}>
              Price your car
              <ArrowRight />
            </a>
          </Button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpenOn(open ? null : location.key)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 cursor-pointer items-center justify-center rounded-md border bg-background lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="border-t bg-card duration-200 animate-in fade-in slide-in-from-top-2 motion-reduce:animate-none lg:hidden"
        >
          <ul className="container-page grid gap-1 py-3">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  aria-current={currentOf(item.id)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted aria-[current]:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={appLinks.signIn}
                className="block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted"
              >
                Sign in
              </a>
            </li>
            <li>
              <a
                href={appLinks.signUp}
                className="block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted"
              >
                Create a free account
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
