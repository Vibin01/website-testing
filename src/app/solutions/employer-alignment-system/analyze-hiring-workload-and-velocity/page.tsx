import type { Metadata } from "next";
import ExplorerPageClient from "./ExplorerPageClient";

export const metadata: Metadata = {
  title:
    "Easy Explorer — Compare Hiring Conditions Across Your Organization | Connect EC",
  description:
    "Compare hiring demand, activity and outcomes across your organization using Hiring Landscape and Hiring Flow views with Easy Explorer.",
};

export default function Page() {
  return <ExplorerPageClient />;
}
