import type { Metadata } from "next";
import PredictorPageClient from "./PredictorPageClient";

export const metadata: Metadata = {
  title: "Easy Predictor — Predictive Alignment for Employers | Connect EC",
  description:
    "Recognize interview and offer risk while there is still an opportunity to act. Explore intervention windows with Easy Predictor.",
};

export default function Page() {
  return <PredictorPageClient />;
}
