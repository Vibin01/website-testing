"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  EmployerChallengeSplit,
  EmployerClosingSection,
  EmployerHeroSection,
  EmployerMidCta,
  EmployerPageShell,
  EmployerStepsSection,
  EmployerSuiteBar,
  EmployerWidgetFrame,
} from "@/components/solutions/employer/EmployerSolutionShared";
import { Reveal } from "@/app/home/MotionReveal";

type FactorKey = "Department" | "Location" | "Primary Skills" | "Recruiter";
type ExplorerView = "landscape" | "flow";

const SAMPLE_DATA: Record<
  FactorKey,
  {
    labels: string[];
    positions: number[];
    schedules: number[];
    offers: number[];
    joiners: number[];
    velocity: number[];
  }
> = {
  Department: {
    labels: ["Department A", "Department B", "Department C"],
    positions: [9, 6, 4],
    schedules: [7, 5, 3],
    offers: [4, 3, 2],
    joiners: [2, 2, 1],
    velocity: [0.55, 0.32, 0.18],
  },
  Location: {
    labels: ["Location A", "Location B", "Location C"],
    positions: [8, 5, 3],
    schedules: [6, 4, 2],
    offers: [3, 2, 1],
    joiners: [2, 1, 1],
    velocity: [0.48, 0.26, 0.14],
  },
  "Primary Skills": {
    labels: ["Skill A", "Skill B", "Skill C"],
    positions: [7, 9, 5],
    schedules: [5, 7, 4],
    offers: [3, 4, 2],
    joiners: [2, 3, 1],
    velocity: [0.38, 0.62, 0.24],
  },
  Recruiter: {
    labels: ["Recruiter A", "Recruiter B", "Recruiter C"],
    positions: [6, 8, 4],
    schedules: [5, 6, 3],
    offers: [2, 4, 2],
    joiners: [1, 3, 1],
    velocity: [0.24, 0.58, 0.2],
  },
};

const COLORS = {
  Positions: "#123D73",
  Schedules: "#0668E1",
  Offers: "#4B91E8",
  Joiners: "#9FC1E9",
  "Hiring Velocity": "#E58A16",
} as const;

const FACTORS: FactorKey[] = [
  "Department",
  "Location",
  "Primary Skills",
  "Recruiter",
];

const STEPS = [
  {
    tag: "01 · Choose",
    title: "Select the organizational view.",
    copy: "Compare Department, Location, Primary Skills or Recruiter. Organization-wide indicators remain unchanged when the chart dimension changes.",
  },
  {
    tag: "02 · Compare",
    title: "Read the Hiring Landscape.",
    copy: "Compare positions, scheduled interviews, offers and joins to see where hiring workload and activity concentrate.",
  },
  {
    tag: "03 · Investigate",
    title: "Review Hiring Flow and pace.",
    copy: "Compare joiners with hiring velocity for the selected dimension, then investigate the conditions behind differences.",
  },
];

const INDICATORS = [
  {
    tag: "Alignment Pressure Index",
    question: "How much hiring demand remains unresolved?",
    desc: "Shows the share of required positions that remains unfilled across the organization.",
    means: "Compare unresolved hiring demand with completed joins.",
    examine: "Investigate where remaining requirements are creating pressure.",
  },
  {
    tag: "Position Load",
    question: "Where does active hiring work remain?",
    desc: "Counts the required positions that remain to be filled across the organization.",
    means: "Review the number of positions still requiring hires.",
    examine: "Examine workload distribution and prioritize roles needing attention.",
  },
  {
    tag: "Execution Intensity",
    question: "How is interview activity supporting hiring?",
    desc: "Shows scheduled interviews relative to hiring demand across the organization.",
    means: "Compare scheduled interviews with hiring demand.",
    examine: "Review whether activity is translating into meaningful progression.",
  },
  {
    tag: "Commitment Reliability",
    question: "How consistently do offers lead to joining?",
    desc: "Shows how consistently extended offers lead to completed joins across the organization.",
    means: "Compare completed joins with offers extended.",
    examine: "Investigate offer-to-joining transitions and commitment loss.",
  },
  {
    tag: "Hiring Velocity",
    question: "Where is hiring progressing faster or slower?",
    desc: "Shows completed joins per elapsed day, helping employers assess hiring pace across the organization.",
    means: "Review joiners per elapsed day across the reporting period.",
    examine: "Examine slower-moving roles or dimensions in Hiring Flow.",
  },
];

function ExplorerWidget() {
  const [view, setView] = useState<ExplorerView>("landscape");
  const [factor, setFactor] = useState<FactorKey>("Department");

  const d = SAMPLE_DATA[factor];
  const chartTitle =
    view === "landscape"
      ? `Hiring Landscape · ${factor}`
      : `Hiring Flow · ${factor}`;
  const legendItems: (keyof typeof COLORS)[] =
    view === "landscape"
      ? ["Positions", "Schedules", "Offers", "Joiners"]
      : ["Hiring Velocity", "Joiners"];

  const left = 24;
  const right = 456;
  const top = 26;
  const base = 158;
  const step = (right - left) / d.labels.length;

  return (
    <EmployerWidgetFrame title="Easy Explorer" badge="Interactive preview">
      <div aria-label="Interactive illustrative comparison">
        <p className="text-lg font-medium text-[#525252]">
          Choose a hiring view and an organizational dimension to explore how
          activity and outcomes differ.
        </p>

        <p className="mt-3 text-lg font-bold uppercase tracking-widest text-[#0668E1]">
          View
        </p>
        <div
          role="group"
          aria-label="Explorer view"
          className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-sm border border-[#DEEDFF] bg-[#F9F9F9] p-1"
        >
          {(
            [
              ["landscape", "Hiring Landscape"],
              ["flow", "Hiring Flow"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={view === k}
              onClick={() => setView(k)}
              className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] py-1.5 text-lg font-bold transition-colors sm:text-lg ${
                view === k
                  ? "bg-[#0668E1] text-white"
                  : "text-[#525252] hover:text-[#0668E1]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="mt-3 text-lg font-bold uppercase tracking-widest text-[#0668E1]">
          Compare by
        </p>
        <div
          role="group"
          aria-label="Select a hiring factor"
          className="mt-1.5 flex flex-wrap gap-1.5"
        >
          {FACTORS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={factor === f}
              onClick={() => setFactor(f)}
              className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2.5 py-1 text-lg font-bold transition-colors ${
                factor === f
                  ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                  : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-3.5 rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3">
          <p className="text-lg font-extrabold text-[#1B1C17]">{chartTitle}</p>

          <svg
            role="img"
            aria-label={`Illustrative ${chartTitle} chart comparing ${legendItems.join(", ")}`}
            viewBox="0 0 480 198"
            className="mt-2 h-auto w-full"
          >
            <line
              x1={left}
              y1={base}
              x2={right}
              y2={base}
              stroke="#AAB9C8"
              strokeWidth={1}
            />
            {[0.5, 1].map((t) => {
              const y = base - t * (base - top);
              return (
                <line
                  key={t}
                  x1={left}
                  y1={y}
                  x2={right}
                  y2={y}
                  stroke="#E7EEF5"
                  strokeWidth={1}
                />
              );
            })}

            {d.labels.map((label, i) => {
              const groupCenter = left + step * (i + 0.5);

              if (view === "landscape") {
                const series: [keyof typeof COLORS, number[]][] = [
                  ["Positions", d.positions],
                  ["Schedules", d.schedules],
                  ["Offers", d.offers],
                  ["Joiners", d.joiners],
                ];
                const barW = 16;
                const gap = 4;
                const total =
                  series.length * barW + (series.length - 1) * gap;

                return (
                  <g key={label}>
                    {series.map(([name, values], j) => {
                      const val = values[i];
                      const h = Math.max(2, (val / 10) * (base - top));
                      const x = groupCenter - total / 2 + j * (barW + gap);
                      const y = base - h;
                      return (
                        <g key={name}>
                          <rect
                            x={x}
                            y={y}
                            width={barW}
                            height={h}
                            rx={2.5}
                            fill={COLORS[name]}
                          />
                          <text
                            x={x + barW / 2}
                            y={y - 4}
                            textAnchor="middle"
                            fill="#152E48"
                            fontSize="9.5"
                            fontWeight="700"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}
                    <text
                      x={groupCenter}
                      y={178}
                      textAnchor="middle"
                      fill="#3B5266"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {label}
                    </text>
                  </g>
                );
              }

              const vel = d.velocity[i];
              const joined = d.joiners[i];
              const velH = Math.max(2, (vel / 0.75) * (base - top));
              const joinedH = Math.max(2, (joined / 4) * (base - top));

              return (
                <g key={label}>
                  <rect
                    x={groupCenter - 26}
                    y={base - velH}
                    width={22}
                    height={velH}
                    rx={2.5}
                    fill={COLORS["Hiring Velocity"]}
                  />
                  <text
                    x={groupCenter - 15}
                    y={base - velH - 4}
                    textAnchor="middle"
                    fill="#152E48"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {vel.toFixed(2)}
                  </text>

                  <rect
                    x={groupCenter + 4}
                    y={base - joinedH}
                    width={22}
                    height={joinedH}
                    rx={2.5}
                    fill={COLORS["Joiners"]}
                  />
                  <text
                    x={groupCenter + 15}
                    y={base - joinedH - 4}
                    textAnchor="middle"
                    fill="#152E48"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {joined}
                  </text>

                  <text
                    x={groupCenter}
                    y={178}
                    textAnchor="middle"
                    fill="#3B5266"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div
            aria-label="Chart legend"
            className="mt-2 flex flex-wrap gap-3 text-lg font-semibold text-[#525252]"
          >
            {legendItems.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <i
                  aria-hidden="true"
                  className="size-2.5 rounded-sm"
                  style={{ background: COLORS[item] }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-3 text-lg font-medium leading-relaxed text-[#727272]">
          Illustrative data, not your organization&apos;s results. Hiring
          Landscape displays counts; Hiring Flow compares joins with joins/day
          using separate relative scales. This visual comparison does not imply
          both metrics share one numerical scale.
        </p>
      </div>
    </EmployerWidgetFrame>
  );
}

export default function ExplorerPageClient() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateControls = () => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    setCanPrev(rail.scrollLeft > 2);
    setCanNext(rail.scrollLeft < maxScroll - 2);
  };

  useEffect(() => {
    updateControls();
    window.addEventListener("resize", updateControls);
    return () => window.removeEventListener("resize", updateControls);
  }, []);

  const scrollRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector("article");
    const dist = firstCard ? firstCard.getBoundingClientRect().width + 16 : 320;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: dir * dist,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Explorer · Exploration Alignment for Employers"
        titleLine1="Hiring Structure,"
        titleAccent="Aligned."
        leads={[
          <p key="1">
            Compare hiring demand, activity and outcomes across your
            organization to see where pressure is building and where progress
            differs.
          </p>,
          <p key="2">
            Explore departments, locations, primary skills and recruiters using
            Hiring Landscape and Hiring Flow views.
          </p>,
        ]}
        anchorLabel="See how Easy Explorer works"
        anchorHref="#how"
        trustNote="Account registration is free · Explorer availability depends on your plan"
        widget={<ExplorerWidget />}
      />

      <EmployerChallengeSplit
        eyebrow="The structural challenge"
        title="Hiring pressure is rarely everywhere. It builds somewhere first."
        lead="Hiring demand, participation and outcomes rarely move uniformly across departments, locations, primary skills or recruiters."
        body={
          <p>
            Easy Explorer combines organization-wide indicators with
            factor-based comparisons, so leaders can distinguish overall hiring
            conditions from where workload and progress differ.
          </p>
        }
      />

      <EmployerStepsSection
        eyebrow="Exploration Alignment in Action"
        title="Choose a dimension. Compare conditions. Investigate the difference."
        steps={STEPS}
      />

      <section
        id="what-explorer-reveals"
        className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <Reveal className="max-w-[780px]">
                <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  What Explorer Helps You Examine
                </p>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Five indicators. One organization-wide view.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  These five indicators describe the whole organization. The
                  interactive charts compare dimensions within it; selecting a
                  dimension does not recalculate organization-wide totals.
                </p>
              </Reveal>

              <div
                role="group"
                aria-label="Indicator navigation"
                className="flex shrink-0 items-center gap-2"
              >
                <button
                  type="button"
                  disabled={!canPrev}
                  aria-controls="explorer-questions"
                  aria-label="Scroll to previous indicators"
                  onClick={() => scrollRail(-1)}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#B2D0F6] bg-white text-[#0668E1] shadow-web-mini transition-colors hover:bg-[#EEF6FF] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!canNext}
                  aria-controls="explorer-questions"
                  aria-label="Scroll to next indicators"
                  onClick={() => scrollRail(1)}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#B2D0F6] bg-white text-[#0668E1] shadow-web-mini transition-colors hover:bg-[#EEF6FF] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={railRef}
              id="explorer-questions"
              role="region"
              aria-roledescription="carousel"
              aria-label="Five organization-wide Explorer indicators"
              tabIndex={0}
              onScroll={updateControls}
              className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scrollbar-hidden"
            >
              {INDICATORS.map((ind) => (
                <article
                  key={ind.tag}
                  className="flex w-[86%] shrink-0 snap-start flex-col rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini sm:w-[48%] lg:w-[32%] min-[1440px]:w-[28%]"
                >
                  <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {ind.tag}
                  </p>
                  <h3 className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]">
                    {ind.question}
                  </h3>
                  <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                    {ind.desc}
                  </p>

                  <div className="mt-auto space-y-2 border-t border-[#DEEDFF] pt-4 text-lg">
                    <div>
                      <span className="block font-bold text-[#0668E1]">
                        What it means
                      </span>
                      <p className="text-[#303030]">{ind.means}</p>
                    </div>
                    <div>
                      <span className="block font-bold text-[#0668E1]">
                        What you can examine
                      </span>
                      <p className="text-[#303030]">{ind.examine}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <EmployerMidCta
              headline="Ready to analyze hiring workload and velocity across your organization?"
              subtext="Create an account to explore the Employer workspace. Explorer availability depends on your plan."
            />
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="explorer" />

      <EmployerClosingSection
        eyebrow="EASY EXPLORER · EXPLORATION ALIGNMENT"
        title="See Where Hiring Pressure Builds."
        copy="Compare workload, hiring activity and outcomes across your organization. Understand where progress differs and decide what requires attention."
        principle="Explore the Conditions. Focus the Response."
      />
    </EmployerPageShell>
  );
}
