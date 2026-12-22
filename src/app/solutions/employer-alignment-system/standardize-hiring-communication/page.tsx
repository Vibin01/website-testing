import type { Metadata } from "next";
import EvaluatorPageClient from "./EvaluatorPageClient";

export const metadata: Metadata = {
  title: "Easy Evaluator | Evaluation Alignment for Employers | Connect EC®",
  description:
    "Easy Evaluator analyzes completed resume and interview evaluations, reveals rejection patterns and assists recruiters with inbuilt templates for Resume, Interview and Offer communication.",
};

export default function Page() {
  return <EvaluatorPageClient />;
}
