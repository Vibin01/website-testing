"use client";

import Link from "next/link";

type SolutionLink = {
  title: string;
  href: string;
};

type SolutionColumn = {
  number: string;
  label: string;
  subtitle: string;
  overviewHref: string;
  ctaLabel: string;
  twoColumns?: boolean;
  items: SolutionLink[];
};

const SOLUTION_COLUMNS: SolutionColumn[] = [
  {
    number: "01",
    label: "Employers",
    subtitle: "Hiring Strategy, Aligned.",
    overviewHref: "/employer-alignment-system",
    ctaLabel: "Explore Employers Solutions →",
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
    number: "02",
    label: "Recruiters",
    subtitle: "Talent Acquisition, Aligned.",
    overviewHref: "/recruiter-alignment-system",
    ctaLabel: "Explore Recruiters Solutions →",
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
    number: "03",
    label: "Candidates",
    subtitle: "Career Progress, Aligned.",
    overviewHref: "/candidate-alignment-system",
    ctaLabel: "Explore Candidates Solutions →",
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
          <strong className="exo-2 block text-h5 font-extrabold leading-tight text-[#1B1C17]">
            Explore Connect EC Solutions
          </strong>
          <p className="mt-1 text-lg font-medium text-[#525252]">
            Purpose-built capabilities for every hiring participant.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-6">
        {SOLUTION_COLUMNS.map((col, idx) => (
          <section
            key={col.number}
            aria-label={`${col.label} solutions`}
            className={idx > 0 ? "border-l border-[#DEEDFF] pl-6" : ""}
          >
            <Link
              href={col.overviewHref}
              onClick={onClose}
              className="flex items-center gap-2.5 text-h6 font-extrabold text-[#1B1C17] transition-colors hover:text-[#0668E1]"
            >
              <span className="exo-2 grid size-8 shrink-0 place-items-center rounded-xs bg-[#EEF6FF] text-sm font-extrabold text-[#0668E1]">
                {col.number}
              </span>
              <span className="exo-2">{col.label}</span>
            </Link>

            <p className="mt-1.5 mb-2.5 text-sm font-medium text-[#727272]">
              {col.subtitle}
            </p>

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
                  className="block rounded-xs px-2 py-1.5 text-sm font-semibold leading-snug text-[#303030] transition-colors hover:bg-[#EEF6FF] hover:text-[#0668E1] focus-visible:bg-[#EEF6FF] focus-visible:text-[#0668E1]"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            <Link
              href={col.overviewHref}
              onClick={onClose}
              className="mt-3 inline-block text-sm font-bold text-[#0668E1] hover:underline"
            >
              {col.ctaLabel}
            </Link>
          </section>
        ))}
      </div>

      <p className="mt-4 border-t border-[#DEEDFF] pt-3 text-xs font-normal text-[#727272]">
        Select a capability to explore it under the relevant audience.
      </p>
      </div>
    </div>
  );
}
