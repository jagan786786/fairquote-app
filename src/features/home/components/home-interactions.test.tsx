import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { ExampleProvider } from "../example/example-provider";
import { PriceAnatomy } from "./price-anatomy";
import { QuoteGame } from "./quote-game";
import { ShowroomTalk } from "./showroom-talk";

const show = (...sections: React.ReactNode[]) =>
  render(
    <MemoryRouter>
      <ExampleProvider>{...sections}</ExampleProvider>
    </MemoryRouter>,
  );
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

describe("QuoteGame", () => {
  it("counts the charges found, and tells a must-pay charge from an extra", () => {
    show(<QuoteGame />);
    press(/Road tax/);
    expect(screen.getByRole("status")).toHaveTextContent("must pay");
    expect(screen.getByText("0 of 3 found")).toBeInTheDocument();
    press(/Handling/);
    expect(screen.getByRole("status")).toHaveTextContent("you can refuse this");
    expect(screen.getByText("1 of 3 found")).toBeInTheDocument();
  });

  it("can show them all, then start again", () => {
    show(<QuoteGame />);
    press("Show me all 3");
    expect(screen.getByText("3 of 3 found")).toBeInTheDocument();
    expect(screen.getByText("₹36,283")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("A fair total is ₹18.6 L – ₹18.9 L.");
    press("Start again");
    expect(screen.getByText("0 of 3 found")).toBeInTheDocument();
  });
});

describe("the example purchase", () => {
  it("changes the price, and the quote in the hero with it", () => {
    show(<QuoteGame key="game" />, <PriceAnatomy key="price" />);
    fireEvent.click(screen.getByRole("radio", { name: "Second car" }));
    // 2 points more road tax on 15,09,400.
    expect(screen.getByText("That change adds ₹30,188.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Road tax \(20%\)/ })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Car"), { target: { value: "nexon-smart" } });
    expect(screen.queryByRole("button", { name: /TCS/ })).not.toBeInTheDocument();
  });

  it("moves the choice with the arrow keys", () => {
    show(<PriceAnatomy key="price" />);
    const payment = screen.getByRole("radiogroup", { name: "Payment" });
    fireEvent.keyDown(payment, { key: "ArrowRight" });
    expect(within(payment).getByRole("radio", { name: "Cash" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByText("That change takes off ₹1,500.")).toBeInTheDocument();
  });
});

describe("ShowroomTalk", () => {
  it("moves on only after a reply that works, and ends with what was questioned", () => {
    show(<ShowroomTalk />);
    press("Can you make it half?");
    expect(screen.queryByRole("button", { name: "Next charge" })).not.toBeInTheDocument();

    press(/Please remove this handling charge/);
    press("Next charge");
    press(/I only want the items I selected/);
    press("Next charge");
    press(/I’m comparing the same zero-depreciation cover/);
    press("See how you did");
    expect(
      screen.getByRole("heading", { name: "₹36,283 questioned in three sentences." }),
    ).toBeInTheDocument();
  });
});
