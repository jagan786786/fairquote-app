import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { appLinks, siteConfig } from "@/config/site";
import { Faq, faqs } from "./faq";
import { Features } from "./features";

describe("Features", () => {
  it("sends every tool card into the app", () => {
    render(<Features />);
    const links = within(screen.getByRole("list")).getAllByRole("link");

    expect(links).toHaveLength(5);
    for (const link of links) {
      expect(link.getAttribute("href")?.startsWith(siteConfig.appUrl)).toBe(true);
    }
    expect(screen.getByRole("link", { name: /Quote audit/ })).toHaveAttribute(
      "href",
      appLinks.quoteChecker,
    );
  });
});

describe("Faq", () => {
  it("lists every question, collapsed until opened", () => {
    const { container } = render(<Faq />);

    expect(container.querySelectorAll("details")).toHaveLength(faqs.length);
    expect(container.querySelector("details[open]")).toBeNull();
    expect(screen.getByText("Is FairQuote free?")).toBeInTheDocument();
  });
});
