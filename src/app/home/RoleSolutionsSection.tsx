"use client";

import Link from "next/link";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";
import { Reveal } from "./MotionReveal";

type SolutionRole = {
  id: "candidate" | "recruiter" | "employer";
  label: string;
  title: string;
  verbs: string;
  description: string;
  cta: string;
  href: string;
  icon: string;
};

const SOLUTION_PALETTE: Record<
  SolutionRole["id"],
  {
    cardHover: string;
    iconRing: string;
    accentText: string;
  }
> = {
  candidate: {
    cardHover: "border-[#DDD8FC] hover:border-[#6D5DF6]",
    iconRing: "border-[#DDD8FC] bg-[#F3F1FF]",
    accentText: "text-[#5B4AE6]",
  },
  recruiter: {
    cardHover: "border-[#BCECE2] hover:border-[#0F9D8A]",
    iconRing: "border-[#BCECE2] bg-[#ECFDF8]",
    accentText: "text-[#047857]",
  },
  employer: {
    cardHover: "border-[#DEEDFF] hover:border-[#0668E1]",
    iconRing: "border-[#DEEDFF] bg-[#F2F8FF]",
    accentText: "text-[#0668E1]",
  },
};

const SOLUTIONS: SolutionRole[] = [
  {
    id: "candidate",
    label: "Candidate",
    title: "Career Progress, Aligned.",
    verbs: "Coordinate · Prepare · Learn · Decide",
    description:
      "Keep interviews, employer insights, feedback and offer decisions connected across opportunities.",
    cta: "Explore Candidate Alignment",
    href: "/candidate-alignment-system",
    icon: "/icons/candidate-round-icon.svg",
  },
  {
    id: "recruiter",
    label: "Recruiter",
    title: "Talent Acquisition, Aligned.",
    verbs: "Coordinate · Anticipate · Evaluate · Engage",
    description:
      "Keep schedules, participation, feedback and candidate commitment connected through joining.",
    cta: "Explore Recruiter Alignment",
    href: "/recruiter-alignment-system",
    icon: "/icons/recruiters-round-icon.svg",
  },
  {
    id: "employer",
    label: "Employer",
    title: "Hiring Strategy, Aligned.",
    verbs: "Calibrate · Diagnose · Standardize · Protect",
    description:
      "Connect hiring targets, evaluations and joining outcomes as business conditions change.",
    cta: "Explore Employer Alignment",
    href: "/employer-alignment-system",
    icon: "/icons/employer-round-icon.svg",
  },
];

export default function RoleSolutionsSection() {
  return (
    <section
      aria-labelledby="solutions-title"
      className="w-full border-t border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(36px,6vw,76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[clamp(16px,5vw,64px)]">
          {/* Header */}
          <Reveal className="mx-auto mb-[clamp(24px,4vw,40px)] max-w-[790px] text-center">
            <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
              Connect EC® · The Hiring Alignment System™
            </span>
            <h2
              id="solutions-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Three Actors. Three Journeys.{" "}
              <span className="text-[#0668E1]">All Aligned.</span>
            </h2>
            <p className="mt-2.5 text-base font-medium text-[#525252]">
              Choose your role to explore how Connect EC supports your hiring
              journey.
            </p>
          </Reveal>

          {/* Role Cards */}
          <div className="grid grid-cols-1 gap-md md:grid-cols-3">
            {SOLUTIONS.map((item, index) => {
              const roleTheme = SOLUTION_PALETTE[item.id];
              return (
                <Reveal key={item.id} delay={index * 0.1} className="h-full">
                  <article
                    className={`flex h-full flex-col items-start rounded-md border bg-white p-[clamp(18px,2.2vw,26px)] shadow-web-mini transition-all duration-200 hover:-translate-y-0.5 hover:shadow-web-medium ${roleTheme.cardHover}`}
                  >
                    <div className="mb-3 flex items-center gap-2.5">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border p-0.5 ${roleTheme.iconRing}`}
                      >
                        <ProgressiveSvgImage
                          src={item.icon}
                          alt={item.label}
                          className="size-full rounded-full object-contain"
                        />
                      </span>
                      <span
                        className={`text-sm font-bold uppercase tracking-widest ${roleTheme.accentText}`}
                      >
                        {item.label}
                      </span>
                    </div>

                    <h3 className="text-h5 font-bold leading-snug text-[#1B1C17]">
                      {item.title}
                    </h3>
                    <p className={`mt-1 text-xl font-bold ${roleTheme.accentText}`}>
                      {item.verbs}
                    </p>
                    <p className="mt-2 mb-4 text-xl font-medium leading-relaxed text-[#525252]">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className={`mt-auto inline-flex items-center gap-1 pt-2 text-xl font-bold hover:underline ${roleTheme.accentText}`}
                    >
                      <span>{item.cta}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
