import type { Metadata } from "next";
import FacilitatorPageClient from "./FacilitatorPageClient";

export const metadata: Metadata = {
  title: "Easy Facilitator — Facilitation Alignment for Employers | Connect EC",
  description:
    "Keep employer-approved content, recruiter ownership and candidate communication connected from offer acceptance to joining with Easy Facilitator.",
};

export default function Page() {
  return <FacilitatorPageClient />;
}
