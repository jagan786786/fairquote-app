import type { Metadata } from "next";

import { MethodologyPage } from "@/features/methodology/methodology-page";

export const metadata: Metadata = {
  title: "How we calculate",
  description:
    "How FairQuote works out a fair on-road price: fixed charges from published rules, insurance as a market range, and dealer extras you can refuse.",
};

export default function Page() {
  return (
    <div className="container-page py-10 sm:py-14">
      <MethodologyPage />
    </div>
  );
}
