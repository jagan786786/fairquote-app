import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { App } from "./app";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe("App routes", () => {
  it("renders the home page with every section", () => {
    renderAt("/");
    for (const name of [
      /Know the fair price of your new car/,
      /A car quote is hard to check/,
      /Four steps from first price to signing/,
      /Every on-road price is three kinds of charge/,
      /Try the tools here/,
      /Practise the conversation first/,
      /Every price says where it came from/,
      /Questions buyers ask/,
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
  });

  it("loads the methodology page", async () => {
    renderAt("/methodology");
    expect(
      await screen.findByRole("heading", { name: /How we work out a fair on-road price/ }),
    ).toBeInTheDocument();
  });

  it("shows a 404 for unknown paths", () => {
    renderAt("/nope");
    expect(screen.getByRole("heading", { name: /This page doesn’t exist/ })).toBeInTheDocument();
  });

  it("scrolls to a section again when its link is pressed twice", async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    renderAt("/");
    const link = screen.getAllByRole("link", { name: "FAQ" })[0]!;
    fireEvent.click(link);
    await vi.waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(1));
    fireEvent.click(link);
    await vi.waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(2));
  });
});
