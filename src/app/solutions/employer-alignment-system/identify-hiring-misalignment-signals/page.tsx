import type { Metadata } from "next";
import NavigatorPageClient from "./NavigatorPageClient";

export const metadata: Metadata = {
  title: "Easy Navigator — Decision Alignment for Employers | Connect EC",
  description:
    "See where recorded interview and offer declines concentrate and examine the conditions behind them with Easy Navigator.",
};

export default function Page() {
  return <NavigatorPageClient />;
}
