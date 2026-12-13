import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { appLinks } from "@/config/site";
import { ToolsTour, tools } from "./tools-tour";

describe("ToolsTour", () => {
  it("shows one tool at a time and switches on click", () => {
    render(<ToolsTour />);

    expect(screen.getByRole("tab", { name: "Fair price" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent(tools[0]!.title);

    fireEvent.click(screen.getByRole("tab", { name: "Quote audit" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(tools[1]!.title);
    expect(screen.getByRole("link", { name: /Audit a quote/ })).toHaveAttribute(
      "href",
      appLinks.quoteChecker,
    );
  });

  it("moves between tabs with the arrow keys, wrapping at the ends", () => {
    render(<ToolsTour />);
    const list = screen.getByRole("tablist");

    fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(screen.getByRole("tab", { name: "Negotiation pack" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Fair price" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });
});
