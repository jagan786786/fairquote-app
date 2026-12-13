import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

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
      /Four tools, one purchase/,
      /What a marked-up quote looks like/,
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
});
