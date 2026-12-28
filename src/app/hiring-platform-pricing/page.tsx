import type { Metadata } from "next";
import PricingPage from "./PricingPage";

export const metadata: Metadata = {
  title: "Hiring Alignment Pricing | Visibility, Diagnosis & Alignment | Connect EC®",
  description:
    "Connect EC employer pricing: start free with Visibility, expand hiring diagnosis and predictive intervention visibility with Diagnosis and Alignment. Free access for recruiters and candidates.",
};

export default function Page() {
  return <PricingPage />;
}
