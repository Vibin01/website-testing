import type { Metadata } from "next";
import CalibratorPageClient from "./CalibratorPageClient";

export const metadata: Metadata = {
  title: "Easy Calibrator | Target Alignment for Employers | Connect EC®",
  description:
    "Set quarterly hiring targets against the conditions required to achieve them. Review target progress, hiring velocity and conversion signals with Easy Calibrator.",
};

export default function Page() {
  return <CalibratorPageClient />;
}
