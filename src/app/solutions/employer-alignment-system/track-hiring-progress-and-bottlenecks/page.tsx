import type { Metadata } from "next";
import RoleTrackerPageClient from "./RoleTrackerPageClient";

export const metadata: Metadata = {
  title: "Easy Role Tracker | Momentum Alignment | Connect EC®",
  description:
    "See which open roles are progressing, which require attention, and who owns the next follow-up with Easy Role Tracker.",
};

export default function Page() {
  return <RoleTrackerPageClient />;
}
