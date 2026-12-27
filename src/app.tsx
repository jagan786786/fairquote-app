import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import { ScrollManager } from "@/components/layout/scroll-manager";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { routes } from "@/config/site";
import { HomePage } from "@/features/home/home-page";
import { NotFoundPage } from "@/features/not-found/not-found-page";

// The home page ships in the first bundle; the methodology page loads when it's opened.
const MethodologyPage = lazy(() =>
  import("@/features/methodology/methodology-page").then((module) => ({
    default: module.MethodologyPage,
  })),
);

export function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>
      <ScrollManager />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Routes>
            <Route path={routes.home} element={<HomePage />} />
            <Route path={routes.methodology} element={<MethodologyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
