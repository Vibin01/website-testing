import type { Metadata } from "next";
import { ResourcesPage } from "../ResourcesPage";

export const metadata: Metadata = {
  title: "Resources & Insights | Connect EC® — The Hiring Alignment System™",
  description:
    "Explore Connect EC insights on awareness, motivation, habits, alignment and hiring continuity for employers, recruiters and candidates.",
};

export default function Page() {
  return <ResourcesPage />;
}
