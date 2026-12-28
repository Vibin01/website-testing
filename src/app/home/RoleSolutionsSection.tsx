"use client";

import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";
import { GradientButton } from "@/components/common/Button/GradientButton";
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
    cardHover: "border-[#DEEDFF]",
    iconRing: "border-[#B2D0F6] bg-[#EEF6FF]",
    accentText: "text-[#0668E1]",
  },
  recruiter: {
    cardHover: "border-[#DEEDFF]",
    iconRing: "border-[#B2D0F6] bg-[#EEF6FF]",
    accentText: "text-[#0668E1]",
  },
  employer: {
    cardHover: "border-[#DEEDFF]",
    iconRing: "border-[#B2D0F6] bg-[#EEF6FF]",
    accentText: "text-[#0668E1]",
  },
};

const SOLUTIONS: SolutionRole[] = [
  {
    id: "employer",
    label: "Employer",
    title: "Hiring Strategy, Aligned",
    verbs: "Calibrate · Diagnose · Standardize · Protect",
    description:
      "Keep targets, execution signals, evaluations, and hiring transitions connected as business and market conditions change.",
    cta: "Explore Employer Alignment",
    href: "/employer-alignment-system",
    icon: "/icons/employer-round-icon.svg",
  },
  {
    id: "recruiter",
    label: "Recruiter",
    title: "Talent Acquisition, Aligned",
    verbs: "Coordinate · Anticipate · Evaluate · Engage",
    description:
      "Keep schedules, participation, feedback, and candidate commitment connected across every hiring stage.",
    cta: "Explore Recruiter Alignment",
    href: "/recruiter-alignment-system",
    icon: "/icons/recruiters-round-icon.svg",
  },
  {
    id: "candidate",
    label: "Candidate",
    title: "Career Progress, Aligned",
    verbs: "Coordinate · Prepare · Learn · Decide",
    description:
      "Keep interviews, verified employer insights, feedback, and offer decisions connected across opportunities.",
    cta: "Explore Candidate Alignment",
    href: "/candidate-alignment-system",
    icon: "/icons/candidate-round-icon.svg",
  },
];

export default function RoleSolutionsSection() {
  return (
    <section
      aria-labelledby="solutions-title"
      className="w-full border-t border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(36px,calc(76/1920*100vw),76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          {/* Header */}
          <Reveal className="mb-[clamp(24px,calc(40/1920*100vw),40px)] text-left">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              CONNECT EC® · THE HIRING ALIGNMENT SYSTEM™
            </span>
            <h2
              id="solutions-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Three Actors. Three Journeys.{" "}
              <span className="whitespace-nowrap text-[#0668E1]">All Aligned.</span>
            </h2>
            <p className="mt-2.5 max-w-[790px] text-base font-medium text-[#525252]">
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
                    className={`flex h-full min-h-[clamp(300px,calc(380/1920*100vw),380px)] flex-col items-center rounded-md border bg-white p-[clamp(24px,calc(38/1920*100vw),38px)] text-center shadow-web-mini ${roleTheme.cardHover}`}
                  >
                    <span
                      className={`mb-4 flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border p-0.5 ${roleTheme.iconRing}`}
                    >
                      <ProgressiveSvgImage
                        src={item.icon}
                        alt={item.label}
                        className="size-full rounded-full object-contain"
                      />
                    </span>

                    <h3 className="text-h5 font-bold leading-snug text-[#1B1C17]">
                      {item.title}
                    </h3>
                    <p className={`mt-2 text-xl font-bold ${roleTheme.accentText}`}>
                      {item.verbs}
                    </p>
                    <p className="mt-3 mb-6 text-xl font-medium leading-relaxed text-[#525252]">
                      {item.description}
                    </p>

                    <GradientButton
                      text={item.cta}
                      link={item.href}
                      variant="outline"
                      className="mt-auto h-btn-h w-full rounded-sm shadow-none! hover:shadow-none! md:px-sm lg:px-md"
                      textClassName="min-[360px]:whitespace-normal xl:whitespace-nowrap"
                    />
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
