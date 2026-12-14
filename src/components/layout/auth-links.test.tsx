import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { appLinks } from "@/config/site";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

describe("account links", () => {
  it("send Sign in to the app's sign-in page", () => {
    render(
      <MemoryRouter>
        <SiteHeader />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", appLinks.signIn);
  });

  it("offer sign-in and a free account in the footer", () => {
    render(
      <MemoryRouter>
        <SiteFooter />
      </MemoryRouter>,
    );
    const account = within(screen.getByRole("navigation", { name: "Account" }));
    expect(account.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", appLinks.signIn);
    expect(account.getByRole("link", { name: "Create a free account" })).toHaveAttribute(
      "href",
      appLinks.signUp,
    );
  });
});
