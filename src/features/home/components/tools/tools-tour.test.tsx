import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { appLinks } from "@/config/site";
import { ExampleProvider } from "../../example/example-provider";
import { ToolsTour, tools } from "./tools-tour";

const renderTour = () =>
  render(
    <ExampleProvider>
      <ToolsTour />
    </ExampleProvider>,
  );
const openTab = (name: string) => fireEvent.click(screen.getByRole("tab", { name }));

describe("ToolsTour", () => {
  it("shows one tool at a time and switches on click", () => {
    renderTour();

    expect(screen.getByRole("tab", { name: "Quote audit" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent(tools[0]!.title);

    fireEvent.click(screen.getByRole("tab", { name: "Showrooms" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(tools[1]!.title);
    expect(screen.getByRole("link", { name: /Compare showrooms/ })).toHaveAttribute(
      "href",
      appLinks.compare,
    );
  });

  it("moves between tabs with the arrow keys, wrapping at the ends", () => {
    renderTour();
    const list = screen.getByRole("tablist");

    fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(screen.getByRole("tab", { name: "Negotiation pack" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Quote audit" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("audits the dealer's amounts as they change", () => {
    renderTour();
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("₹15,083 above fair");
    fireEvent.change(screen.getByLabelText("Insurance (zero-dep)"), { target: { value: "60000" } });
    expect(panel).not.toHaveTextContent("₹15,083 above fair");
    fireEvent.change(screen.getByLabelText("Handling / logistics"), { target: { value: "0" } });
    expect(panel).toHaveTextContent("₹13,200 above fair");
    expect(panel).not.toHaveTextContent("₹8,000 above fair");
  });

  it("finds a cheaper showroom further away", () => {
    renderTour();
    openTab("Showrooms");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("radio", { name: "15 km" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Showroom E is ₹18,000 cheaper than the nearest one.",
    );
  });

  it("copies only the charges the buyer wants to raise", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    renderTour();
    openTab("Negotiation pack");
    fireEvent.click(screen.getByRole("checkbox", { name: /Accessories/ }));
    fireEvent.click(screen.getByRole("button", { name: "Copy the notes" }));
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Handling / logistics"));
    expect(writeText).toHaveBeenCalledWith(expect.not.stringContaining("Accessories"));
    vi.unstubAllGlobals();
  });
});
