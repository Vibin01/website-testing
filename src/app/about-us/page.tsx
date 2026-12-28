import type { Metadata } from "next";
import AboutUsClient from "./AboutUsClient";

export const metadata: Metadata = {
  title: "About Connect EC® | Why Hiring Alignment Matters",
  description:
    "Discover why Connect EC was built: to make changing hiring conditions visible, support timely action and preserve hiring continuity. Built by PRIMETHIC.",
};

export default function Page() {
  return <AboutUsClient />;
}
