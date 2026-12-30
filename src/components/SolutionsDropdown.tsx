"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SolutionLink = {
  title: string;
  href: string;
};

type SolutionColumn = {
  icon: string;
  label: string;
  subtitle: string;
  overviewHref: string;
  ctaLabel: string;
  twoColumns?: boolean;
  items: SolutionLink[];
};

const SOLUTION_COLUMNS: SolutionColumn[] = [
  {
    icon: "/icons/employer-round-icon.svg",
    label: "Employers",
    subtitle: "Hiring Strategy, Aligned.",
    overviewHref: "/employer-alignment-system",
    ctaLabel: "Explore Employers Solutions",
    twoColumns: true,
    items: [
      {
        title: "Easy Calibrator",
        href: "/solutions/employer-alignment-system/improve-hiring-target-achievement",
      },
      {
        title: "Easy Explorer",
        href: "/solutions/employer-alignment-system/analyze-hiring-workload-and-velocity",
      },
      {
        title: "Easy Navigator",
        href: "/solutions/employer-alignment-system/identify-hiring-misalignment-signals",
      },
      {
        title: "Easy Role Tracker",
        href: "/solutions/employer-alignment-system/track-hiring-progress-and-bottlenecks",
      },
      {
        title: "Easy Evaluator",
        href: "/solutions/employer-alignment-system/standardize-hiring-communication",
      },
      {
        title: "Easy Facilitator",
        href: "/solutions/employer-alignment-system/improve-offer-acceptance-to-joining",
      },
      {
        title: "Easy Predictor",
        href: "/solutions/employer-alignment-system/predict-hiring-drop-offs-early",
      },
    ],
  },
  {
    icon: "/icons/recruiters-round-icon.svg",
    label: "Recruiters",
    subtitle: "Talent Acquisition, Aligned.",
    overviewHref: "/recruiter-alignment-system",
    ctaLabel: "Explore Recruiters Solutions",
    items: [
      {
        title: "Easy Scheduler",
        href: "/solutions/recruiter-alignment-system/manage-interview-scheduling",
      },
      {
        title: "Easy Predictor",
        href: "/solutions/recruiter-alignment-system/predict-interview-no-shows",
      },
      {
        title: "Easy Evaluator",
        href: "/solutions/recruiter-alignment-system/collect-interview-feedback",
      },
      {
        title: "Easy Facilitator",
        href: "/solutions/recruiter-alignment-system/improve-offer-to-joining-conversion",
      },
    ],
  },
  {
    icon: "/icons/candidate-round-icon.svg",
    label: "Candidates",
    subtitle: "Career Progress, Aligned.",
    overviewHref: "/candidate-alignment-system",
    ctaLabel: "Explore Candidates Solutions",
    items: [
      {
        title: "Easy Scheduler",
        href: "/solutions/candidate-alignment-system/manage-interview-schedule",
      },
      {
        title: "Easy Reviewer",
        href: "/solutions/candidate-alignment-system/verified-employer-interview-insights",
      },
      {
        title: "Easy Evaluator",
        href: "/solutions/candidate-alignment-system/interview-feedback-for-candidates",
      },
      {
        title: "Easy Facilitator",
        href: "/solutions/candidate-alignment-system/manage-job-offers",
      },
    ],
  },
];

type SolutionsDropdownProps = {
  onClose: () => void;
};

export default function SolutionsDropdown({ onClose }: SolutionsDropdownProps) {
  return (
    <div
      id="ce-solutions-menu"
      className="fixed left-1/2 top-[76px] z-[10002] w-[min(1100px,calc(100vw-36px))] -translate-x-1/2 pt-2 text-left"
    >
      <div className="rounded-lg border border-[#B2D0F6] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-medium">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#DEEDFF] pb-3.5">
        <div>
          <strong className="exo-2 block text-h4 font-extrabold leading-tight text-[#1B1C17]">
            Explore Connect EC Solutions
          </strong>
          <p className="mt-1 text-xl font-medium text-[#525252]">
            Purpose-built capabilities for every hiring participant.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-6">
        {SOLUTION_COLUMNS.map((col, idx) => (
          <section
            key={col.label}
            aria-label={`${col.label} solutions`}
            className={idx > 0 ? "border-l border-[#DEEDFF] pl-6" : ""}
          >
            <Link
              href={col.overviewHref}
              onClick={onClose}
              className="group mb-3 flex items-center gap-3 text-left transition-colors"
            >
              <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B2D0F6] bg-[#EEF6FF] p-0.5">
                <img
                  src={col.icon}
                  alt=""
                  aria-hidden="true"
                  className="size-full rounded-full object-contain"
                />
              </span>
              <span className="min-w-0">
                <span className="exo-2 block text-h5 font-extrabold leading-tight text-[#1B1C17] transition-colors group-hover:text-[#0668E1]">
                  {col.label}
                </span>
                <span className="mt-0.5 block text-lg font-medium leading-snug text-[#727272]">
                  {col.subtitle}
                </span>
              </span>
            </Link>

            <div
              className={
                col.twoColumns
                  ? "grid grid-cols-2 gap-x-2.5 gap-y-0.5"
                  : "grid grid-cols-1 gap-y-0.5"
              }
            >
              {col.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-xs px-2 py-1.5 text-xl font-semibold leading-snug text-[#303030] transition-colors hover:bg-[#EEF6FF] hover:text-[#0668E1] focus-visible:bg-[#EEF6FF] focus-visible:text-[#0668E1]"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            <Link
              href={col.overviewHref}
              onClick={onClose}
              className="mt-3 inline-flex items-center gap-1.5 text-xl font-bold text-[#0668E1] hover:underline"
            >
              <span>{col.ctaLabel}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </section>
        ))}
      </div>

      <p className="mt-4 border-t border-[#DEEDFF] pt-3 text-lg font-normal text-[#727272]">
        Select a capability to explore it under the relevant audience.
      </p>
      </div>
    </div>
  );
}
