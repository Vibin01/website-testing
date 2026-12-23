"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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

type NavStage = "Interview" | "Offer";
type NavView = "department" | "location" | "skills" | "recruiter";

const BAR_SCALE = 10;

const VIEW_LABELS: Record<NavView, string> = {
  department: "Department",
  location: "Location",
  skills: "Primary skills",
  recruiter: "Recruiter",
};

const NAV_DATA: Record<
  NavStage,
  Record<NavView, { labels: string[]; values: number[]; insight: string }>
> = {
  Interview: {
    department: {
      labels: ["IT", "UI/UX", "Testing"],
      values: [7, 5, 3],
      insight:
        "IT has the highest sample interview decline count in this illustration. Compare with interview volume and supporting records.",
    },
    location: {
      labels: ["Chennai", "Bengaluru", "Pune"],
      values: [8, 5, 3],
      insight:
        "Chennai has the highest sample interview decline count. Compare with interview volume before drawing conclusions.",
    },
    skills: {
      labels: ["JavaScript", "UI/UX", "Testing"],
      values: [7, 5, 3],
      insight:
        "JavaScript has the highest sample interview decline count in this illustration. Review the supporting records for context.",
    },
    recruiter: {
      labels: ["Recruiter A", "Recruiter B", "Recruiter C"],
      values: [7, 5, 3],
      insight:
        "Recruiter A has the highest sample interview decline count in this illustration. Compare with assigned hiring volume.",
    },
  },
  Offer: {
    department: {
      labels: ["IT", "UI/UX", "Testing"],
      values: [6, 4, 2],
      insight:
        "IT has the highest sample offer decline count in this illustration. Compare with offer volume and supporting records.",
    },
    location: {
      labels: ["Bengaluru", "Chennai", "Pune"],
      values: [7, 4, 2],
      insight:
        "Bengaluru has the highest sample offer decline count. Compare with offer volume before drawing conclusions.",
    },
    skills: {
      labels: ["JavaScript", "UI/UX", "Testing"],
      values: [6, 4, 2],
      insight:
        "JavaScript has the highest sample offer decline count in this illustration. Review the supporting records for context.",
    },
    recruiter: {
      labels: ["Recruiter A", "Recruiter B", "Recruiter C"],
      values: [6, 4, 2],
      insight:
        "Recruiter A has the highest sample offer decline count in this illustration. Compare with assigned hiring volume.",
    },
  },
};

const STEPS = [
  {
    tag: "01 · Identify",
    title: "Recognize the decline pattern",
    copy: "Start with the Candidate Continuity Score, stage-specific misalignment distribution and leading recorded drivers.",
  },
  {
    tag: "02 · Examine",
    title: "Locate where declines concentrate",
    copy: "Compare Department, Location, Primary Skills and Recruiter views, then review supporting volumes and recorded reasons.",
  },
  {
    tag: "03 · Respond",
    title: "Investigate what changed",
    copy: "Follow driver trends across periods, examine affected hiring stages and identify where leadership attention may be useful.",
  },
];

const DRIVERS = [
  {
    tag: "Driver 01",
    title: "Role Value",
    copy: "Declines related to role expectations, opportunity fit, growth, work-life balance, and location.",
    question:
      "Which roles and expectations account for these reported declines?",
  },
  {
    tag: "Driver 02",
    title: "Execution",
    copy: "Declines related to recruitment coordination, communication, feedback, and process experience.",
    question:
      "Where might coordination, feedback or process experience need review?",
  },
  {
    tag: "Driver 03",
    title: "Compensation",
    copy: "Declines related to compensation expectations and terms presented in an offer.",
    question:
      "Are compensation concerns concentrated in particular roles or locations?",
  },
  {
    tag: "Driver 04",
    title: "Market",
    copy: "Declines related to another opportunity or reported market conditions.",
    question:
      "Where are competing opportunities or reported market conditions affecting decisions?",
  },
];

function NavigatorWidget() {
  const [stage, setStage] = useState<NavStage>("Interview");
  const [view, setView] = useState<NavView>("department");

  const d = NAV_DATA[stage][view];

  return (
    <EmployerWidgetFrame title="Easy Navigator" badge="Interactive preview">
      <p className="text-lg font-medium leading-snug text-[#525252]">
        Select a hiring stage and organizational dimension to compare sample
        decline counts. Counts alone do not establish risk rates or causes.
      </p>

      <div
        role="group"
        aria-label="Select a hiring stage"
        className="mt-3 grid grid-cols-2 gap-1.5 rounded-sm border border-[#DEEDFF] bg-[#F9F9F9] p-1"
      >
        {(["Interview", "Offer"] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={stage === s}
            onClick={() => setStage(s)}
            className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] py-1.5 text-lg font-bold transition-colors sm:text-lg ${
              stage === s
                ? "bg-[#0668E1] text-white"
                : "text-[#525252] hover:text-[#0668E1]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <span className="mt-3 block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
        View patterns by
      </span>
      <div
        role="group"
        aria-label="Choose a pattern view"
        className="mt-1.5 flex flex-wrap gap-1.5"
      >
        {(Object.keys(VIEW_LABELS) as NavView[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={view === k}
            onClick={() => setView(k)}
            className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2.5 py-1 text-lg font-bold transition-colors ${
              view === k
                ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6]"
            }`}
          >
            {VIEW_LABELS[k]}
          </button>
        ))}
      </div>

      <div
        aria-atomic="true"
        aria-live="polite"
        className="mt-4 rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-4"
      >
        <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
          {stage} · {VIEW_LABELS[view]}
        </p>

        <div className="mt-3 space-y-2.5">
          {d.labels.map((label, i) => (
            <div
              key={label}
              className="grid grid-cols-[88px_1fr_24px] items-center gap-2.5 text-lg font-semibold"
            >
              <span className="truncate text-[#1B1C17]">{label}</span>
              <span
                aria-hidden="true"
                className="block h-2.5 overflow-hidden rounded-full bg-[#DEEDFF]"
              >
                <span
                  className="block h-full rounded-full bg-[#0668E1] transition-all duration-200"
                  style={{
                    width: `${Math.min(100, Math.round((d.values[i] / BAR_SCALE) * 100))}%`,
                  }}
                />
              </span>
              <b className="text-right text-[#0668E1]">{d.values[i]}</b>
            </div>
          ))}
        </div>

        <p className="mt-3 rounded-sm border-l-4 border-[#0668E1] bg-white px-3 py-2 text-lg font-semibold leading-relaxed text-[#303030]">
          {d.insight}
        </p>
      </div>

      <p className="mt-3 text-lg font-semibold text-[#525252]">
        Illustrative decline counts · Fixed 0–10 record scale · Compare with
        interview or offer volume before interpreting.
      </p>
      <p className="mt-1 text-lg font-medium text-[#727272]">
        Illustrative records only · Categories and patterns are based on
        recorded decline reasons, not inferred causes.
      </p>
    </EmployerWidgetFrame>
  );
}

export default function NavigatorPageClient() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(true);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [focused, setFocused] = useState(false);

  const updateControls = () => {
    const rail = carouselRef.current;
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

  useEffect(() => {
    const rail = carouselRef.current;
    if (!rail || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.15 }
    );
    obs.observe(rail);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (paused || focused || !isVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const rail = carouselRef.current;
      if (!rail || document.hidden) return;
      const cards = Array.from(rail.querySelectorAll("article"));
      if (!cards.length) return;
      const firstOffset = cards[0].offsetLeft;
      let nearest = 0;
      let smallest = Infinity;
      cards.forEach((c, idx) => {
        const dist = Math.abs(c.offsetLeft - firstOffset - rail.scrollLeft);
        if (dist < smallest) {
          smallest = dist;
          nearest = idx;
        }
      });
      const nextIdx = nearest >= cards.length - 1 ? 0 : nearest + 1;
      rail.scrollTo({
        left: Math.max(0, cards[nextIdx].offsetLeft - firstOffset),
        behavior: "smooth",
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, focused, isVisible]);

  const scrollByCard = (dir: -1 | 1) => {
    const rail = carouselRef.current;
    if (!rail) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: dir * Math.round(rail.clientWidth * 0.75),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Navigator · Decision Alignment for Employers"
        titleLine1="Hiring Decisions,"
        titleAccent="Aligned."
        leads={[
          <p key="1">
            See where recorded interview and offer declines concentrate—and
            examine the conditions behind them.
          </p>,
          <p key="2">
            Compare decline patterns by stage, organizational context, recorded
            reason and trend. Identify what deserves a closer review before
            deciding how to respond.
          </p>,
        ]}
        anchorLabel="Explore misalignment drivers"
        anchorHref="#patterns"
        trustNote="Account registration is free · Navigator availability depends on your plan"
        widget={<NavigatorWidget />}
      />

      <EmployerChallengeSplit
        eyebrow="The employer challenge"
        title={
          <>
            A decline is an outcome.
            <br />
            Its reason provides direction.
          </>
        }
        lead="Interview and offer declines are recorded outcomes. Their reasons can differ across roles, teams, locations and time periods."
        body={
          <p>
            Easy Navigator organizes recorded decline reasons into misalignment
            drivers and shows where they concentrate, enabling employers to
            investigate patterns rather than react to isolated outcomes.
          </p>
        }
      />

      <EmployerStepsSection
        eyebrow="Decision alignment in action"
        title="Identify the pattern. Examine the context. Prioritize the response."
        steps={STEPS}
      />

      <section
        id="patterns"
        className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <Reveal className="max-w-[780px]">
                <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-xl font-bold uppercase tracking-widest text-[#0668E1]">
                  What Navigator helps you examine
                </p>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Four recorded misalignment drivers. A clearer direction for
                  review.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Explore the categories assigned to recorded interview and offer
                  declines. Compare where each driver appears, then examine the
                  underlying records and context.
                </p>
              </Reveal>

              <div
                role="group"
                aria-label="Driver navigation"
                className="flex shrink-0 items-center gap-2"
              >
                <button
                  type="button"
                  disabled={!canPrev}
                  aria-controls="driver-carousel"
                  aria-label="Scroll to previous drivers"
                  onClick={() => scrollByCard(-1)}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#B2D0F6] bg-white text-[#0668E1] shadow-web-mini transition-colors hover:bg-[#EEF6FF] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-pressed={paused}
                  aria-label={
                    paused
                      ? "Resume automatic driver scroll"
                      : "Pause automatic driver scroll"
                  }
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-4 text-lg font-bold text-[#0668E1] shadow-web-mini hover:bg-[#EEF6FF]"
                >
                  {paused ? (
                    <Play className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="size-3.5" aria-hidden="true" />
                  )}
                  <span>{paused ? "Play" : "Pause"}</span>
                </button>
                <button
                  type="button"
                  disabled={!canNext}
                  aria-controls="driver-carousel"
                  aria-label="Scroll to next drivers"
                  onClick={() => scrollByCard(1)}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#B2D0F6] bg-white text-[#0668E1] shadow-web-mini transition-colors hover:bg-[#EEF6FF] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              id="driver-carousel"
              role="region"
              aria-label="Four misalignment drivers"
              tabIndex={0}
              onScroll={updateControls}
              onFocus={() => setFocused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setFocused(false);
                }
              }}
              className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scrollbar-hidden lg:grid lg:grid-cols-4 lg:overflow-visible"
            >
              {DRIVERS.map((drv) => (
                <article
                  key={drv.tag}
                  className="flex w-[86%] shrink-0 snap-start flex-col rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini sm:w-[48%] lg:w-auto"
                >
                  <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {drv.tag}
                  </p>
                  <h3 className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]">
                    {drv.title}
                  </h3>
                  <p className="mt-2 mb-4 text-xl font-medium leading-relaxed text-[#525252]">
                    {drv.copy}
                  </p>
                  <p className="mt-auto rounded-sm border-l-4 border-[#0668E1] bg-[#F2F8FF] p-3 text-lg font-medium text-[#303030]">
                    <strong className="block font-bold text-[#004BA6]">
                      Leadership question:
                    </strong>
                    {drv.question}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-4 text-lg font-medium leading-relaxed text-[#525252]">
              <strong className="font-bold text-[#1B1C17]">
                Interpret recorded reasons in context:
              </strong>{" "}
              Compare driver distributions with stage, department, location,
              primary skill, recruiter, reporting period, and the number of
              opportunities at that stage. Counts show concentration, not
              probability or proven causation.
            </p>

            <EmployerMidCta
              headline="Ready to move from outcomes to clearer diagnostic visibility?"
              subtext="Review recorded reasons and investigate where misalignment patterns are concentrated."
            />
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="navigator" />

      <EmployerClosingSection
        eyebrow="DECISION ALIGNMENT · EASY NAVIGATOR"
        title="Find Where Hiring Decisions Need Attention."
        copy="Compare recorded interview and offer declines across stages, drivers and organizational contexts to guide focused leadership review."
        principle="Recognize the Pattern. Investigate the Cause."
      />
    </EmployerPageShell>
  );
}
