"use client";

import { KeyboardEvent, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeMotionConfig, Reveal } from "@/app/home/MotionReveal";
import { GradientButton } from "@/components/common/Button/GradientButton";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

type ScenarioKey = "interview" | "offer" | "role";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    status: string;
    statusCopy: string;
    change: string;
    changeCopy: string;
  }
> = {
  interview: {
    label: "Interview",
    status: "Interview Confirmed",
    statusCopy: "The interview remains scheduled in the calendar.",
    change: "Availability Changes.",
    changeCopy:
      "The candidate may no longer be available at the agreed time, even though the booking has not changed.",
  },
  offer: {
    label: "Offer",
    status: "Offer Accepted",
    statusCopy: "The offer acceptance remains recorded.",
    change: "Expectations Shift.",
    changeCopy:
      "Compensation, alternative options or personal circumstances may affect the candidate’s current joining intent.",
  },
  role: {
    label: "Role",
    status: "Role Active",
    statusCopy: "The hiring requirement remains open.",
    change: "Priorities Change.",
    changeCopy:
      "Business needs, capacity or urgency may shift while the original hiring plan stays on record.",
  },
};

const SCENARIO_ORDER: ScenarioKey[] = ["interview", "offer", "role"];

const JOURNEY_STEPS = [
  {
    num: "01 · BEGIN",
    title: "Intention",
    copy: "What a person expects or wants.",
  },
  {
    num: "02 · CHOOSE",
    title: "Decision",
    copy: "What the person commits to—and the record captures.",
  },
  {
    num: "03 · FOLLOW THROUGH",
    title: "Action",
    copy: "What people actually do as conditions evolve.",
  },
  {
    num: "04 · EXPERIENCE",
    title: "Outcome",
    copy: "What becomes visible when the hiring stage concludes.",
    isHighlight: true,
  },
];

const ALIGNMENT_STEPS = [
  { num: "01", text: "Understand the changing context" },
  { num: "02", text: "Reassess intention" },
  { num: "03", text: "Make or revisit the decision" },
  { num: "04", text: "Adapt the next action" },
];

const APPROACH_CARDS = [
  { num: "01 · REVEAL", title: "Reveal", copy: "Make emerging changes visible." },
  { num: "02 · FOCUS", title: "Focus", copy: "Identify what requires attention." },
  { num: "03 · INTERVENE", title: "Intervene", copy: "Support timely, informed action." },
  { num: "04 · PROTECT", title: "Protect", copy: "Keep the next transition connected." },
];

const AUDIENCES = [
  {
    icon: "/icons/employer-round-icon.svg",
    role: "Employers",
    subtitle: "Hiring Strategy, Aligned.",
    copy: "Keep priorities, execution conditions, evaluations and hiring outcomes connected as business realities change.",
    linkLabel: "Explore Employer Alignment",
    href: "/employer-alignment-system",
  },
  {
    icon: "/icons/recruiters-round-icon.svg",
    role: "Recruiters",
    subtitle: "Talent Acquisition, Aligned.",
    copy: "Keep scheduling, participation, feedback and candidate commitment connected across hiring stages.",
    linkLabel: "Explore Recruiter Alignment",
    href: "/recruiter-alignment-system",
  },
  {
    icon: "/icons/candidate-round-icon.svg",
    role: "Candidates",
    subtitle: "Career Progress, Aligned.",
    copy: "Keep interview responses, employer insights, shared feedback and offer decisions connected across opportunities.",
    linkLabel: "Explore Candidate Alignment",
    href: "/candidate-alignment-system",
  },
];

const ACCESS_OPTIONS = [
  {
    role: "Employer",
    desc: "Web portal workspace for hiring targets, evaluation consistency, and transition intelligence.",
    cta: "Create Employer Account",
    href: "https://employer.connectec.app/register",
  },
  {
    role: "Recruiter",
    desc: "Android app with free access for coordinated scheduling, participation signals, and follow-through.",
    cta: "Open Connect EC App",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
  {
    role: "Candidate",
    desc: "Android app with free access to manage interviews, insights, shared feedback, and offers.",
    cta: "Open Connect EC App",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
];

export default function AboutUsClient() {
  const [scenario, setScenario] = useState<ScenarioKey>("interview");
  const [accessOpen, setAccessOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeScenario = SCENARIOS[scenario];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIdx =
      (idx + (event.key === "ArrowRight" ? 1 : -1) + SCENARIO_ORDER.length) %
      SCENARIO_ORDER.length;
    const nextKey = SCENARIO_ORDER[nextIdx];
    setScenario(nextKey);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <HomeMotionConfig>
      <main id="main-content" className="overflow-x-clip bg-white text-[#1B1C17]">
        {/* Section 1: Home Light Hero */}
        <section className="relative w-full overflow-hidden border-b border-white bg-white py-[clamp(44px,calc(84/1920*100vw),84px)] text-[#1B1C17]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-start gap-[clamp(28px,calc(60/1920*100vw),60px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.12fr_0.88fr]">
              <Reveal immediate y={14}>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  About Connect EC® · The Hiring Alignment System™
                </span>

                <h1 className="text-h1 font-extrabold leading-[1.08] tracking-tight text-[#1B1C17]">
                  We Optimized the System.
                  <span className="block text-[#0668E1]">
                    Hiring Still Breaks.
                  </span>
                </h1>

                <p className="mt-4 max-w-[600px] text-base font-medium leading-relaxed text-[#303030]">
                  We broadcast opportunities. We automate workflows. We optimize
                  processes.
                </p>

                <p className="mt-3 max-w-[600px] text-base font-bold leading-relaxed text-[#1B1C17]">
                  But hiring depends on people. And people can change—even after
                  a decision has been made.
                </p>

                <span className="mt-4 block text-h5 font-bold text-[#0668E1]">
                  Alignment Preserves Hiring Continuity.
                </span>

                <div className="mt-[clamp(20px,calc(28/1920*100vw),28px)]">
                  <a
                    href="#hidden-movement"
                    className="inline-flex min-h-btn-h items-center justify-center gap-2 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border-[2px] border-[#0668E1] bg-[#0668E1] px-[clamp(16px,calc(28/1920*100vw),28px)] py-2 text-xl font-bold text-white transition-all hover:brightness-105 hover:shadow-[0_8px_25px_rgba(0,117,255,0.35)]"
                  >
                    <span>Discover why we built Connect EC</span>
                    <ArrowRight className="size-iconsize-sm shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>

              {/* Right Visual Card: Clean White Outer Container */}
              <Reveal immediate delay={0.12} y={14} className="min-w-0">
                <div
                  aria-label="Illustration comparing recorded hiring status and changing conditions"
                  className="rounded-lg border border-[#B2D0F6] bg-white p-[clamp(22px,calc(32/1920*100vw),32px)] text-[#1B1C17] shadow-web-medium"
                >
                  <div className="flex items-center gap-4 rounded-md border border-[#0668E1] bg-[#0668E1] px-5 py-4 text-white">
                    <span
                      aria-hidden="true"
                      className="size-3.5 shrink-0 rounded-full bg-[#4ADE80] shadow-[0_0_0_6px_rgba(74,222,128,0.24)]"
                    />
                    <div>
                      <strong className="exo-2 block text-h5 font-bold text-white">
                        Interview Confirmed
                      </strong>
                      <small className="block text-lg font-medium text-white/90">
                        Recorded status · unchanged
                      </small>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mx-auto h-9 w-[2px] bg-gradient-to-b from-[#0668E1]/40 to-[#F59E0B]"
                  />

                  <div className="rounded-md border border-[#F59E0B]/60 bg-[#E17F06]/10 px-5 py-4 text-[#1B1C17]">
                    <b className="block text-lg font-bold uppercase tracking-widest text-[#E17F06]">
                      Conditions changed
                    </b>
                    <p className="mt-1.5 text-h6 font-semibold text-[#1B1C17]">
                      Candidate availability has shifted.
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#DEEDFF] pt-4 text-left text-lg font-medium leading-relaxed text-[#525252]">
                    The record can stay the same while the circumstances behind
                    it move.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 2: The Unseen Movement (Interactive Comparison) */}
        <section
          id="hidden-movement"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  The unseen movement
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  The Status Holds.{" "}
                  <span className="text-[#0668E1]">The Conditions Move.</span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  What is recorded may remain unchanged even while the
                  conditions influencing the next action begin to shift.
                </p>
              </Reveal>

              {/* Interactive Tabs: Separate rounded-full pills */}
              <div
                role="tablist"
                aria-label="Hiring scenario"
                className="mt-[clamp(20px,calc(32/1920*100vw),32px)] flex flex-wrap gap-2.5"
              >
                {SCENARIO_ORDER.map((key, idx) => {
                  const isActive = scenario === key;
                  return (
                    <button
                      key={key}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-controls="scenario-comparison"
                      aria-selected={isActive}
                      onClick={() => setScenario(key)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`card-hover-shadow inline-flex h-10 cursor-pointer items-center justify-center rounded-full border px-5 text-lg font-bold shadow-none! transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0668E1] ${isActive
                        ? "border-[#0668E1] bg-[#0668E1] text-white"
                        : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#B2D0F6] hover:bg-[#F2F8FF] hover:text-[#0668E1]"
                        }`}
                    >
                      {SCENARIOS[key].label}
                    </button>
                  );
                })}
              </div>

              {/* 2-Panel Comparison */}
              <div
                id="scenario-comparison"
                role="region"
                aria-live="polite"
                className="mt-5"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={scenario}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    className="grid grid-cols-1 gap-md md:grid-cols-2"
                  >
                    <article className="relative flex min-h-[190px] flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(20px,calc(32/1920*100vw),32px)] shadow-web-mini md:min-h-[200px]">
                      <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                        Recorded status
                      </span>
                      <h3
                        id="scenario-status"
                        className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]"
                      >
                        {activeScenario.status}
                      </h3>
                      <p
                        id="scenario-status-copy"
                        className="mb-5 mt-3 text-xl font-medium leading-relaxed text-[#525252]"
                      >
                        {activeScenario.statusCopy}
                      </p>
                      <p className="mt-auto border-t border-[#DEEDFF] pt-4 text-lg font-semibold text-[#727272]">
                        What the system records
                      </p>
                    </article>

                    <article className="flex min-h-[190px] flex-col rounded-md border border-[#0668E1] bg-[#0668E1] p-[clamp(20px,calc(32/1920*100vw),32px)] text-white shadow-web-medium md:min-h-[200px]">
                      <span className="text-lg font-bold uppercase tracking-widest text-[#E5F1FF]">
                        Changing conditions
                      </span>
                      <h3
                        id="scenario-change"
                        className="exo-2 mt-2 text-h5 font-extrabold text-white"
                      >
                        {activeScenario.change}
                      </h3>
                      <p
                        id="scenario-change-copy"
                        className="mb-5 mt-3 text-xl font-medium leading-relaxed text-white"
                      >
                        {activeScenario.changeCopy}
                      </p>
                      <p className="mt-auto border-t border-white/25 pt-4 text-lg font-semibold text-white">
                        What may influence the next action
                      </p>
                    </article>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                >
                  <ArrowUpRight className="size-4" />
                </span>
                <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                  Status shows what was recorded. Changing conditions influence
                  what happens next.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Where Continuity Breaks */}
        <section className="w-full border-b border-[#DEEDFF] bg-white py-[clamp(40px,calc(84/1920*100vw),84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Where continuity breaks
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  The Outcome Happens Last.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  No-shows, withdrawals and stalled roles may become visible at
                  the outcome, even when the changes affecting them began
                  earlier.
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
                {JOURNEY_STEPS.map((step, i) => (
                  <Reveal key={step.title} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                      <div>
                        <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                          {step.num}
                        </span>
                        <h3 className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                          {step.copy}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <p className="mt-6 text-center text-base font-semibold text-[#1B1C17]">
                Earlier visibility creates an opportunity to adapt before
                continuity breaks.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Our Philosophy (Home Cobalt Radial Panel on #F2F8FF) */}
        <section
          id="our-philosophy"
          className="w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)] text-[#1B1C17]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Our philosophy
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Change Is Inevitable.{" "}
                  <span className="text-[#0668E1]">Disconnection Is Not.</span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Progress depends on how people adapt when circumstances
                  change—not merely on completing the first step.
                </p>
              </Reveal>

              <div className="mt-[clamp(36px,calc(60/1920*100vw),60px)] grid grid-cols-1 items-start gap-xl lg:grid-cols-[1.1fr_0.9fr] lg:gap-[clamp(64px,calc(120/1920*100vw),120px)]">
                <Reveal className="flex max-w-[500px] flex-col text-[#1B1C17]">
                  <div>
                    <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                      The alignment definition
                    </span>
                    <blockquote className="exo-2 mt-5 text-h5 font-bold leading-snug text-[#1B1C17]">
                      Alignment is the structural condition that enables
                      behavioural continuity to remain coherent through change.
                    </blockquote>
                  </div>
                  <p className="mt-8 text-xl font-medium leading-relaxed text-[#525252]">
                    It does not stop change. It enables understanding,
                    intentions and actions to remain coherent as conditions
                    evolve.
                  </p>
                </Reveal>

                <Reveal delay={0.1} className="grid w-full gap-3 lg:max-w-[440px] lg:justify-self-end">
                  {ALIGNMENT_STEPS.map((item) => (
                    <div
                      key={item.num}
                      className="flex items-center gap-4 rounded-md border border-[#DEEDFF] bg-white px-5 py-4 text-[#1B1C17] shadow-web-mini"
                    >
                      <b className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-[#B2D0F6] bg-[#EEF6FF] text-xl font-extrabold text-[#0668E1]">
                        {item.num}
                      </b>
                      <span className="text-xl font-bold text-[#1B1C17]">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Why Connect EC Exists */}
        <section
          id="our-approach"
          className="w-full border-b border-[#DEEDFF] bg-white py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Why Connect EC exists
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  See What Status Cannot Show.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Connect EC helps hiring participants recognize emerging
                  changes, focus attention and respond before a disrupted
                  outcome becomes the only signal.
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
                {APPROACH_CARDS.map((card, i) => (
                  <Reveal key={card.title} delay={i * 0.08} className="h-full">
                    <article className="relative h-full overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                      <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                        {card.num}
                      </span>
                      <h3 className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                        {card.copy}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                >
                  <ArrowUpRight className="size-4" />
                </span>
                <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                  <strong className="font-bold text-[#0668E1]">
                    Human judgment stays in control.
                  </strong>{" "}
                  Connect EC brings visibility and opportunities to act; it does
                  not guarantee attendance, acceptance or joining.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: One Hiring System */}
        <section
          id="who-we-serve"
          className="w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  One hiring system
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Different Goals.{" "}
                  <span className="text-[#0668E1]">
                    One Need for Continuity.
                  </span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Each participant makes different decisions. Their progress
                  depends on what happens within their own journey and across
                  the people involved.
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {AUDIENCES.map((aud, i) => (
                  <Reveal key={aud.role} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(20px,calc(28/1920*100vw),28px)] shadow-web-mini">
                      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B2D0F6] bg-[#EEF6FF] p-0.5">
                        <img
                          src={aud.icon}
                          alt=""
                          aria-hidden="true"
                          className="size-full rounded-full object-contain"
                        />
                      </div>
                      <h3 className="exo-2 mt-4 text-h5 font-extrabold text-[#1B1C17]">
                        {aud.role}
                      </h3>
                      <h4 className="mt-1 text-xl font-bold text-[#0668E1]">
                        {aud.subtitle}
                      </h4>
                      <p className="mt-3 mb-5 text-xl font-medium leading-relaxed text-[#525252]">
                        {aud.copy}
                      </p>
                      <Link
                        href={aud.href}
                        className="mt-auto inline-flex items-center gap-1.5 text-lg font-bold text-[#1B1C17] transition-colors hover:text-[#0668E1]"
                      >
                        <span>{aud.linkLabel}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Built by PRIMETHIC */}
        <section
          id="primethic"
          className="w-full bg-[#EEF6FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-lg px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[clamp(64px,calc(120/1920*100vw),120px)]">
              <Reveal className="max-w-[560px]">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  The company behind Connect EC®
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  <span className="text-[#0668E1]">Built by PRIMETHIC.</span>
                  <span className="block text-[#1B1C17]">
                    Grounded in Alignment Continuity.
                  </span>
                </h2>
                <p className="mt-4 text-base font-medium leading-relaxed text-[#303030]">
                  Connect EC® is a product of{" "}
                  <strong className="font-bold text-[#1B1C17]">
                    PRIMETHIC Private Limited
                  </strong>
                  , an Alignment Intelligence company.
                </p>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  PRIMETHIC developed the Theory of Alignment Continuity and its
                  proprietary Alignment Architecture to understand how alignment
                  can be recognized, evaluated and sustained through change.
                </p>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Connect EC applies this work to hiring, connecting employer
                  priorities, recruiter execution and candidate decisions.
                </p>

                <div className="mt-6">
                  <GradientButton
                    text="Explore PRIMETHIC"
                    link="https://primethic.com/"
                    variant="outline"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.1} className="w-full lg:ml-auto lg:w-[calc(100%-10px)]">
                <div className="flex flex-col justify-between rounded-lg border border-[#0668E1] bg-[#0668E1] p-[clamp(20px,calc(34/1920*100vw),34px)] text-white shadow-web-medium">
                  <small className="text-lg font-bold uppercase tracking-widest text-[#E5F1FF]">
                    THE FOUNDATION
                  </small>
                  <strong className="exo-2 mt-6 mb-6 block text-h1 font-extrabold leading-[1.06] text-white">
                    Alignment
                    <br />
                    Continuity.
                  </strong>
                  <span className="border-t border-white/25 pt-4 text-xl font-bold tracking-wide text-white">
                    Within. Across. Actively Sustained.
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 8: Closing CTA Banner */}
        <section className="closing-cta-bg w-full border-t border-[#DEEDFF] py-[clamp(44px,calc(84/1920*100vw),84px)] text-center text-[#1B1C17]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <Reveal className="w-full px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <span className="mb-md inline-block rounded-full bg-white px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Why Connect EC exists
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                We Don&rsquo;t Make People Behave Like Systems. We Build Systems
                That Respond When People Change.
              </h2>
              <p className="mx-auto mt-3 max-w-[720px] text-base font-medium leading-relaxed text-[#303030]">
                Alignment Preserves Hiring Continuity.
              </p>

              <div
                aria-hidden="true"
                className="mx-auto my-6 h-px w-[min(560px,85%)] bg-[#B2D0F6]"
              />

              <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
                {[
                  "See change earlier.",
                  "Adapt the next action.",
                  "Protect what follows.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xl font-bold text-[#1B1C17]"
                  >
                    <img
                      src="/icons/tick-gradient-icon.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-5 shrink-0 object-contain"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex justify-center">
                <button
                  type="button"
                  id="about-get-started"
                  onClick={() => setAccessOpen(true)}
                  className="inline-flex min-h-btn-h cursor-pointer items-center justify-center gap-2 rounded-sm border-[2px] border-[#0668E1] bg-[linear-gradient(203.87deg,#0075FF_15.37%,#0668E1_84.69%)] px-[clamp(18px,calc(30/1920*100vw),30px)] py-2 text-xl font-bold text-white transition-[color,background-color,border-color,box-shadow,filter] duration-200 hover:brightness-105 hover:shadow-[0_8px_25px_rgba(0,117,255,0.35)]"
                >
                  <span>Unlock Connect EC for Free</span>
                  <ArrowRight className="size-iconsize-sm shrink-0" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Role Access Chooser Dialog */}
        <Dialog open={accessOpen} onOpenChange={setAccessOpen}>
          <DialogContent className="max-w-[540px] rounded-md border border-[#B2D0F6] bg-white p-6 text-[#1B1C17]">
            <DialogTitle className="exo-2 text-h4 font-extrabold text-[#1B1C17]">
              Choose your access
            </DialogTitle>
            <p className="mt-1 text-xl font-medium text-[#525252]">
              Select your role to start with Connect EC for free.
            </p>
            <div className="mt-4 grid gap-3">
              {ACCESS_OPTIONS.map((opt) => (
                <a
                  key={opt.role}
                  href={opt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-4 transition-colors hover:border-[#0668E1] hover:bg-[#EEF6FF]"
                >
                  <div>
                    <strong className="block text-h6 font-extrabold text-[#0668E1]">
                      {opt.role}
                    </strong>
                    <span className="mt-0.5 block text-lg font-medium text-[#525252]">
                      {opt.desc}
                    </span>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-[#0668E1]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </HomeMotionConfig>
  );
}
