"use client";

import { Fragment, KeyboardEvent, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronsRight,
  Minus,
  Plus,
} from "lucide-react";
import { GradientButton } from "@/components/common/Button/GradientButton";
import { HomeMotionConfig, Reveal } from "@/app/home/MotionReveal";
import ClosingRolePreview from "./ClosingRolePreview";
import type {
  RoleAlignmentPageData,
  RolePressureIconKey,
} from "./types";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function splitDotLines(text: string) {
  const parts = text.split(/(?<=\.)\s+(?=[A-Z])/);
  if (parts.length <= 1) return text;
  return parts.map((part, i) => (
    <span key={i} className="block">
      {part}
    </span>
  ));
}

/** Uniform primary blue tokens for stage pills, badges, and bars. */
const STAGE_SHADES = [
  {
    activePill: "border-[#0668E1] bg-[#0668E1] text-white",
    badge: "bg-[#EEF6FF] text-[#0668E1] border-[#B2D0F6]",
    bar: "bg-[#0668E1]",
  },
  {
    activePill: "border-[#0668E1] bg-[#0668E1] text-white",
    badge: "bg-[#EEF6FF] text-[#0668E1] border-[#B2D0F6]",
    bar: "bg-[#0668E1]",
  },
  {
    activePill: "border-[#0668E1] bg-[#0668E1] text-white",
    badge: "bg-[#EEF6FF] text-[#0668E1] border-[#B2D0F6]",
    bar: "bg-[#0668E1]",
  },
  {
    activePill: "border-[#0668E1] bg-[#0668E1] text-white",
    badge: "bg-[#EEF6FF] text-[#0668E1] border-[#B2D0F6]",
    bar: "bg-[#0668E1]",
  },
];

const PRESSURE_ICON_MAP: Record<RolePressureIconKey, string> = {
  conversations: "/pressure-icons/candidate-conversations.png",
  interviews: "/pressure-icons/candidate-interviews.png",
  schedules: "/pressure-icons/recruiter-schedules.png",
  opportunities: "/pressure-icons/candidate-opportunities.png",
  positions: "/pressure-icons/recruiter-positions.png",
  panels: "/pressure-icons/recruiter-panels.png",
  market: "/pressure-icons/employer-market.png",
  direction: "/pressure-icons/employer-direction.png",
  execution: "/pressure-icons/employer-execution.png",
};

const SOLUTION_CARD_ICON_MAP: Record<string, string> = {
  calibrator: "/solutions/employer/calibrator-icon.svg",
  explorer: "/solutions/employer/explorer-icon.svg",
  navigator: "/solutions/employer/navigator-icon.svg",
  "role-tracker": "/solutions/employer/tracker-icon.svg",
  evaluator: "/solutions/employer/evaluator-icon.svg",
  facilitator: "/solutions/recruiter/facilitator-icon.png",
  predictor: "/solutions/employer/predictor-icon.svg",
  scheduler: "/recruiters/icons/coordinate-icon.svg",
  reviewer: "/solutions/employer/navigator-icon.svg",
  calibrate: "/solutions/employer/calibrator-icon.svg",
  diagnose: "/solutions/employer/navigator-icon.svg",
  standardize: "/solutions/employer/evaluator-icon.svg",
  protect: "/solutions/employer/predictor-icon.svg",
};

const HERO_STAGE_ICON_MAP: Record<string, string> = {
  target: "/employer/icons/target-icon.svg",
  evaluation: "/employer/icons/evaluation-icon.svg",
  selection: "/employer/icons/selection-icon.svg",
  hiring: "/employer/icons/hiring-icon.svg",
  sourcing: "/recruiters/icons/sourcing-icon.svg",
  scheduling: "/recruiters/icons/scheduling-icon.svg",
  closure: "/recruiters/icons/closure-icon.svg",
  application: "/candidate/icons/application-icon.svg",
  interview: "/candidate/icons/interview-icon.svg",
  offer: "/candidate/icons/offer-icon.svg",
  joining: "/candidate/icons/joining-icon.svg",
};

function PressureIcon({ icon }: { icon: RolePressureIconKey }) {
  const src = PRESSURE_ICON_MAP[icon] || "/employer/icons/target-icon.svg";
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className="size-8 object-contain"
    />
  );
}

function ActionAnchor({
  label,
  href,
  external,
  className,
}: {
  label: string;
  href: string;
  external?: boolean;
  className: string;
}) {
  const content = (
    <>
      <span>{label}</span>
      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
    </>
  );

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function RoleAlignmentPageView({
  data,
}: {
  data: RoleAlignmentPageData;
}) {
  const [heroStageIndex, setHeroStageIndex] = useState(0);
  const [continuityIndex, setContinuityIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(
    {}
  );
  const [highlightedCardId, setHighlightedCardId] = useState<string | null>(
    null
  );
  const continuityTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStage =
    data.hero.stages[heroStageIndex] || data.hero.stages[0];
  const activeContinuity =
    data.continuity.tabs[continuityIndex] || data.continuity.tabs[0];

  const progressWidthPercent =
    data.hero.stages.length > 1
      ? (heroStageIndex / (data.hero.stages.length - 1)) * 75
      : 0;

  const handleContinuityKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = data.continuity.tabs.length;
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % count;
    else if (event.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    if (next < 0) return;
    event.preventDefault();
    setContinuityIndex(next);
    continuityTabRefs.current[next]?.focus();
  };

  const toggleCardDetails = (cardId: string) => {
    setExpandedCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const focusSolutionCard = (href: string) => {
    if (!href.startsWith("#")) return;
    const targetId = href.slice(1);
    setHighlightedCardId(targetId);
    window.setTimeout(() => {
      setHighlightedCardId((prev) => (prev === targetId ? null : prev));
    }, 2200);
  };

  return (
    <HomeMotionConfig>
      <main className="overflow-x-clip bg-white text-[#1B1C17]">
        {/* Section 1: Hero + Interactive Stage Continuity Widget */}
        <section
          aria-labelledby="role-hero-title"
          className="relative w-full overflow-hidden border-b border-[#DEEDFF] bg-[radial-gradient(circle_at_86%_16%,rgba(6,104,225,0.08)_0%,transparent_44%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_100%)] py-[clamp(44px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-start gap-[clamp(24px,calc(52/1920*100vw),52px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.02fr_0.98fr]">
              {/* Left Copy Column (Outside Box -> larger text-base / text-xl eyebrow) */}
              <Reveal immediate y={14}>
                <p className="mb-md inline-flex items-center gap-2 rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {data.hero.eyebrow}
                </p>

                <h1
                  id="role-hero-title"
                  className="text-h1 font-extrabold leading-[1.06] tracking-tight text-[#1B1C17]"
                >
                  {data.hero.titleLine1}
                  <span className="block text-[#0668E1]">
                    {data.hero.titleAccent}
                  </span>
                </h1>

                <p className="mt-4 max-w-[560px] text-base font-medium leading-relaxed text-[#525252]">
                  {data.hero.lead}
                </p>

                <div className="mt-[clamp(20px,calc(30/1920*100vw),30px)] flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <GradientButton
                    text={data.hero.primaryCta.label}
                    link={data.hero.primaryCta.href}
                    className="w-full sm:w-fit"
                  />

                  <GradientButton
                    text={data.hero.secondaryCtaLabel}
                    link="#solutions"
                    variant="outline"
                    className="w-full sm:w-fit"
                  />
                </div>

                <p className="mt-3 text-xl font-medium text-[#727272]">
                  {data.hero.trust}
                </p>
              </Reveal>

              {/* Right Interactive Continuity Box (Inside Box -> text-xl body / text-lg meta) */}
              <Reveal immediate delay={0.12} y={14} className="min-w-0 mt-4 md:mt-0">
                <aside
                  aria-label={data.hero.journeyAriaLabel}
                  className=" relative overflow-hidden rounded-lg border border-[#B2D0F6] bg-white p-[clamp(16px,calc(26/1920*100vw),26px)] shadow-web-medium"
                >

                  <div className="mb-7">
                    <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                      {data.hero.journeyHeading}
                    </h3>
                  </div>

                  {/* Interactive 4-Stage Rail */}
                  <div
                    role="group"
                    aria-label={data.hero.journeyGroupAriaLabel}
                    className="relative mb-4 grid grid-cols-4 gap-1.5 sm:gap-2"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[23px] right-[12.5%] left-[12.5%] h-[2px] bg-[#DEEDFF] sm:top-[27px]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[23px] left-[12.5%] h-[2px] bg-[#0668E1] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-[27px]"
                      style={{ width: `${progressWidthPercent}%` }}
                    />

                    {data.hero.stages.map((stage, index) => {
                      const isActive = index === heroStageIndex;
                      const isCompleted = index < heroStageIndex;
                      const shade = STAGE_SHADES[index] || STAGE_SHADES[1];
                      return (
                        <button
                          key={stage.index}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setHeroStageIndex(index)}
                          className="stage-rail-btn relative z-10 flex min-w-0 cursor-pointer flex-col items-center px-0.5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0668E1]"
                        >
                          <span
                            className={`mb-2 flex size-12 items-center justify-center rounded-full border-2 p-2 transition-colors duration-200 sm:size-14 ${isActive
                              ? shade.activePill
                              : isCompleted
                                ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                                : "border-[#B2D0F6] bg-white text-[#525252] hover:border-[#0668E1] hover:text-[#0668E1]"
                              }`}
                          >
                            {HERO_STAGE_ICON_MAP[stage.label.toLowerCase()] ? (
                              <img
                                src={HERO_STAGE_ICON_MAP[stage.label.toLowerCase()]}
                                alt=""
                                aria-hidden="true"
                                className={`size-full object-contain ${isActive ? "brightness-0 invert" : ""
                                  }`}
                              />
                            ) : (
                              stage.index
                            )}
                          </span>
                          <span
                            className={`w-full break-words text-lg font-bold leading-tight transition-colors duration-200 sm:text-xl ${isActive ? "text-[#0668E1]" : "text-[#525252]"
                              }`}
                          >
                            {stage.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Stage Detail Box */}
                  <div
                    aria-live="polite"
                    className="min-h-[146px] rounded-md border border-[#DEEDFF] bg-[linear-gradient(135deg,#F2F8FF_0%,#EEF6FF_100%)] p-[clamp(14px,calc(18/1920*100vw),18px)]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStage.index}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                      >
                        <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                          {activeStage.kicker}
                        </span>
                        <h3 className="mt-1 text-h6 font-bold leading-snug text-[#1B1C17]">
                          {activeStage.title}
                        </h3>
                        <p className="mt-1.5 text-xl font-medium leading-relaxed text-[#525252]">
                          {activeStage.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-3 rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3.5 py-2.5 text-lg font-bold text-[#1B1C17]">
                    {data.hero.journeyFooter}
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 2: Changing Reality & 3 Pressure Cards */}
        <section
          id="challenges"
          aria-labelledby="reality-title"
          className="w-full bg-white py-[clamp(36px,calc(76/1920*100vw),76px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {data.reality.eyebrow}
                </span>
                <h2
                  id="reality-title"
                  className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
                >
                  {(() => {
                    const parts = data.reality.title.split(
                      /(?<=\.)\s+(?=[^.]+\.$)/,
                    );
                    return parts.length === 2 ? (
                      <>
                        <span className="md:block md:whitespace-nowrap">{parts[0]}</span>{" "}
                        <span className="md:block">{parts[1]}</span>
                      </>
                    ) : (
                      data.reality.title
                    );
                  })()}
                </h2>
                <p className="mt-3 max-w-[820px] text-base font-medium leading-relaxed text-[#525252]">
                  {data.reality.lead}
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md md:grid-cols-3">
                {data.reality.cards.map((card, index) => {
                  const shade = STAGE_SHADES[index] || STAGE_SHADES[0];
                  return (
                    <Reveal key={card.id} delay={index * 0.08} className="h-full">
                      <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini transition-colors duration-200 hover:border-[#B2D0F6] hover:shadow-web-medium">
                        <div className="mb-4 flex flex-col items-start gap-2.5">
                          <span className="flex size-9 items-center justify-start">
                            <PressureIcon icon={card.icon} />
                          </span>
                          <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                            {card.badge}
                          </span>
                        </div>
                        <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                          {card.description}
                        </p>
                      </article>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delay={0.14}>
                <div className="mt-6 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                  <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                    {data.reality.bridge}
                  </p>
                </div>

                {data.reality.changeStrip && (
                  <div
                    aria-label={data.reality.changeStrip.ariaLabel}
                    className="mt-4 flex flex-col items-start justify-between gap-3 rounded-md border border-[#DEEDFF] bg-[#F2F8FF] px-[clamp(14px,calc(20/1920*100vw),20px)] py-3.5 sm:flex-row sm:items-center"
                  >
                    <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                      {data.reality.changeStrip.label}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {data.reality.changeStrip.values.map((val) => (
                        <span
                          key={val}
                          className="rounded-sm border border-[#B2D0F6] bg-white px-3 py-1 text-lg font-bold text-[#0668E1]"
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 3: Continuity Comparison + 4 Connected Priorities */}
        <section
          id="system"
          aria-labelledby="continuity-section-title"
          className="w-full border-y border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(36px,calc(76/1920*100vw),76px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="max-w-[840px]">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {data.continuity.eyebrow}
                </span>
                <h2
                  id="continuity-section-title"
                  className="exo-2 text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
                >
                  {data.continuity.titleLine1}{" "}
                  <span className="text-[#0668E1]">
                    {data.continuity.titleAccent}
                  </span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  {data.continuity.lead}
                </p>
              </Reveal>

              {/* Interactive 3-State Continuity Comparison Box */}
              <Reveal delay={0.1}>
                <div
                  aria-label={data.continuity.experienceAriaLabel}
                  className="mt-[clamp(22px,calc(32/1920*100vw),32px)] overflow-hidden rounded-lg border border-[#D1D5DB] bg-white shadow-web-medium"
                >
                  {/* 3 State Selector Tabs */}
                  <div
                    role="tablist"
                    aria-label="Explore continuity states"
                    className="grid grid-cols-1 gap-2.5 border-b border-[#DEEDFF] bg-[#F9F9F9] p-3 sm:grid-cols-3"
                  >
                    {data.continuity.tabs.map((tab, index) => {
                      const isSelected = continuityIndex === index;
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            continuityTabRefs.current[index] = el;
                          }}
                          type="button"
                          role="tab"
                          id={`continuity-tab-${tab.id}`}
                          aria-controls="continuity-stage-panel"
                          aria-selected={isSelected}
                          tabIndex={isSelected ? 0 : -1}
                          onClick={() => setContinuityIndex(index)}
                          onKeyDown={(e) => handleContinuityKeyDown(e, index)}
                          className={`flex cursor-pointer flex-col items-start rounded-sm border px-4 py-3.5 text-left transition-colors duration-200 ${isSelected
                            ? "border-[#0668E1] bg-[#0668E11A]"
                            : "border-[#DEEDFF] bg-white hover:border-[#B2D0F6]"
                            }`}
                        >
                          <span
                            className={`text-lg font-bold tracking-widest ${isSelected ? "text-[#0668E1]" : "text-[#727272]"
                              }`}
                          >
                            {tab.tabNumber}
                          </span>
                          <span
                            className={`mt-0.5 text-base font-bold ${isSelected ? "text-[#0668E1]" : "text-[#1B1C17]"
                              }`}
                          >
                            {tab.tabTitle}
                          </span>
                          <span
                            className={`text-lg font-medium ${isSelected ? "text-[#303030]" : "text-[#525252]"
                              }`}
                          >
                            {tab.tabSubtitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active State Canvas (stacked via CSS Grid so tab switches never jump) */}
                  <div
                    id="continuity-stage-panel"
                    role="tabpanel"
                    aria-labelledby={`continuity-tab-${activeContinuity.id}`}
                    aria-live="polite"
                    className="grid p-[clamp(18px,calc(36/1920*100vw),36px)]"
                  >
                    {data.continuity.tabs.map((state) => {
                      const isActive = state.id === activeContinuity.id;
                      return (
                        <div
                          key={state.id}
                          aria-hidden={!isActive}
                          className={`col-start-1 row-start-1 grid grid-cols-1 items-center gap-[clamp(20px,calc(44/1920*100vw),44px)] transition-opacity duration-300 lg:grid-cols-[0.82fr_1.18fr] ${isActive
                            ? "opacity-100"
                            : "pointer-events-none invisible select-none opacity-0"
                            }`}
                        >
                          <div>
                            <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                              {state.stateOverline}
                            </span>
                            <h3 className="exo-2 mt-2 text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                              {splitDotLines(state.title)}
                            </h3>
                            <p className="mt-3 text-xl font-medium leading-relaxed text-[#525252]">
                              {state.description}
                            </p>
                            <div className="mt-5 flex items-center gap-2.5 text-lg font-bold text-[#0668E1]">
                              <span
                                aria-hidden="true"
                                className={`size-2.5 shrink-0 rounded-full bg-[#0668E1] ${state.id === "connected"
                                  ? "shadow-[0_0_0_4px_rgba(6,104,225,0.16)]"
                                  : ""
                                  }`}
                              />
                              <span>{state.note}</span>
                            </div>
                          </div>

                          {/* Diagram Frame */}
                          <div className="min-w-0 rounded-md border border-[#DEEDFF] bg-[radial-gradient(circle_at_85%_15%,rgba(6,104,225,0.06),transparent_60%),#F2F8FF] p-[clamp(16px,calc(24/1920*100vw),24px)]">
                            <span className="mb-4 block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                              {state.diagramLabel}
                            </span>

                            {state.kind === "risk-rows" ? (
                              <div className="space-y-2.5">
                                {state.rows.map((row) => (
                                  <div
                                    key={row.step}
                                    className="grid grid-cols-[1fr] items-center gap-x-2.5 gap-y-1.5 rounded-sm border border-[#DEEDFF] bg-white p-3 sm:grid-cols-[1fr_auto] sm:gap-3"
                                  >
                                    <div className="min-w-0">
                                      <strong className="block text-xl font-bold text-[#1B1C17]">
                                        {row.transition}
                                      </strong>
                                      <span className="block text-lg font-medium text-[#525252]">
                                        {row.detail}
                                      </span>
                                    </div>
                                    <span className="justify-self-start rounded-sm border border-[#B2D0F6] bg-[#EEF6FF] px-2.5 py-1 text-lg font-bold text-[#0668E1] sm:justify-self-end">
                                      {row.tag}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <>
                                <div className="flex flex-col items-stretch sm:flex-row sm:items-stretch">
                                  {state.nodes.map((node, i) => {
                                    const isConnected =
                                      state.kind === "flow-connected";
                                    return (
                                      <Fragment key={node.step}>
                                        <div
                                          className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-sm border border-[#DEEDFF] bg-white px-2.5 py-3 text-center"
                                        >
                                          <strong className="text-xl font-bold leading-snug text-[#1B1C17] sm:text-lg xl:text-xl">
                                            {node.title}
                                          </strong>
                                          <span className="mt-0.5 text-lg font-medium leading-tight text-[#525252] sm:text-sm xl:text-lg">
                                            {node.meta}
                                          </span>
                                        </div>
                                        {i < state.nodes.length - 1 && (
                                          <span
                                            aria-hidden="true"
                                            className="flex shrink-0 items-center justify-center py-1.5 sm:px-1.5 sm:py-0"
                                          >
                                            {isConnected ? (
                                              <>
                                                <ArrowDown className="size-4 text-[#0668E1] sm:hidden" />
                                                <ArrowRight className="hidden size-4 text-[#0668E1] sm:block" />
                                              </>
                                            ) : (
                                              <>
                                                <span className="h-3.5 w-0 border-l-2 border-dashed border-[#0668E1] sm:hidden" />
                                                <span className="hidden h-0 w-4 border-t-2 border-dashed border-[#0668E1] sm:block" />
                                              </>
                                            )}
                                          </span>
                                        )}
                                      </Fragment>
                                    );
                                  })}
                                </div>

                                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-[#DEEDFF] pt-3 text-lg font-bold text-[#0668E1]">
                                  {state.kind === "flow-connected" ? (
                                    <>
                                      <span
                                        aria-hidden="true"
                                        className="size-2 rounded-full bg-[#0668E1]"
                                      />
                                      <span>
                                        {state.diagramFooterSteps[0]}
                                      </span>
                                      <ArrowRight
                                        className="size-4 text-[#0668E1]"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        {state.diagramFooterSteps[1]}
                                      </span>
                                      <ArrowRight
                                        className="size-4 text-[#0668E1]"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        {state.diagramFooterSteps[2]}
                                      </span>
                                    </>
                                  ) : (
                                    <span className="text-[#525252]">
                                      {state.diagramFooter}
                                    </span>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              {/* Four Connected Priorities Rail (Outside -> Heading H3 exo-2 + Lead text-base; Cards Inside -> text-h5 + text-xl) */}
              <Reveal delay={0.14}>
                <div className="mt-[clamp(28px,calc(44/1920*100vw),44px)] flex flex-col items-start gap-2">
                  <div>
                    <span className="mb-1.5 inline-block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                      {data.continuity.prioritiesEyebrow}
                    </span>
                    <h3 className="exo-2 mt-0 text-h2 font-extrabold leading-tight text-[#1B1C17]">
                      {data.continuity.prioritiesTitle}
                    </h3>
                  </div>
                  <p className="text-base font-medium text-[#525252]">
                    {data.continuity.prioritiesLead}
                  </p>
                </div>

                <div
                  aria-label={data.continuity.prioritiesAriaLabel}
                  className="mt-5 grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4"
                >
                  {data.continuity.priorities.map((item, idx) => {
                    const shade = STAGE_SHADES[idx] || STAGE_SHADES[0];
                    return (
                      <a
                        key={item.index}
                        href={item.href}
                        onClick={() => focusSolutionCard(item.href)}
                        className="group flex h-full flex-col rounded-md border border-[#DEEDFF] bg-white p-[clamp(16px,calc(22/1920*100vw),22px)] shadow-web-mini transition-shadow duration-200 hover:shadow-web-medium"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <span className="flex size-10 items-center justify-center rounded-sm bg-[#EEF6FF] text-lg font-extrabold text-[#0668E1]">
                            {item.index}
                          </span>
                          {idx === data.continuity.priorities.length - 1 ? (
                            <Check
                              className="size-5 shrink-0 text-[#0668E1]"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronsRight
                              className="size-5 shrink-0 text-[#0668E1] transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span className="text-lg font-bold uppercase tracking-wider text-[#0668E1]">
                          {item.stage}
                        </span>
                        <h4 className="exo-2 mt-1 text-h5 font-extrabold text-[#1B1C17]">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 mb-4 text-xl font-medium leading-relaxed text-[#525252]">
                          {item.description}
                        </p>
                        <span className="mt-auto flex items-center justify-between border-t border-[#DEEDFF] pt-3 text-xl font-medium text-[#1B1C17] transition-colors duration-200 group-hover:text-[#0668E1]">
                          <span>{item.result}</span>
                          <ArrowUpRight className="size-4.5 shrink-0" aria-hidden="true" />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 4: Four Solutions / Capabilities Cards */}
        <section
          id="solutions"
          aria-labelledby="solutions-section-title"
          aria-label={data.solutions.regionAriaLabel}
          className="w-full bg-white py-[clamp(36px,calc(76/1920*100vw),76px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-[720px]">
                  <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {data.solutions.eyebrow}
                  </span>
                  <h2
                    id="solutions-section-title"
                    className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
                  >
                    {splitDotLines(data.solutions.title)}
                  </h2>
                  <p className="mt-2.5 text-base font-medium leading-relaxed text-[#525252]">
                    {data.solutions.lead}
                  </p>
                </div>

                <a
                  href="#start"
                  className="inline-flex shrink-0 items-center gap-1.5 text-base font-bold text-[#0668E1] hover:underline"
                >
                  <span>{data.solutions.jumpLabel}</span>
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md md:grid-cols-2 xl:grid-cols-4">
                {data.solutions.cards.map((card, index) => {
                  const isOpen = Boolean(expandedCards[card.id]);
                  const isTarget = highlightedCardId === card.id;
                  const shade = STAGE_SHADES[index] || STAGE_SHADES[0];
                  return (
                    <Reveal key={card.id} delay={index * 0.08} className="h-full">
                      <article
                        id={card.id}
                        className={`flex h-full scroll-mt-24 flex-col rounded-md border bg-white p-[clamp(16px,calc(22/1920*100vw),22px)] shadow-web-mini transition-colors duration-200 hover:shadow-web-medium ${isTarget
                          ? "border-[#0668E1] ring-2 ring-[#0668E1]/25 shadow-web-medium"
                          : "border-[#DEEDFF] hover:border-[#B2D0F6]"
                          }`}
                      >
                        <div className="flex items-center justify-start">
                          <span
                            aria-hidden="true"
                            className="flex size-12 shrink-0 items-center justify-center"
                          >
                            {SOLUTION_CARD_ICON_MAP[card.id] ? (
                              <img
                                src={SOLUTION_CARD_ICON_MAP[card.id]}
                                alt=""
                                className="size-full object-contain"
                              />
                            ) : (
                              card.symbol
                            )}
                          </span>
                        </div>

                        <h3 className="exo-2 mt-3 text-h5 font-extrabold text-[#1B1C17]">
                          {card.title}
                        </h3>
                        <h4 className="mt-1 text-h6 font-bold leading-snug text-[#0668E1]">
                          {card.headline}
                        </h4>
                        <span className="mt-1 block text-lg font-bold tracking-wide text-[#727272]">
                          {card.dimension}
                        </span>

                        <p className="mt-2.5 mb-4 text-xl font-medium leading-relaxed text-[#525252]">
                          {card.description}
                        </p>

                        {/* Expandable How-It-Works Accordion */}
                        <div className="mt-auto border-t border-[#DEEDFF] pt-3">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => toggleCardDetails(card.id)}
                            className="flex w-full cursor-pointer items-center justify-between text-left text-xl font-bold text-[#1B1C17]"
                          >
                            <span>See how it works</span>
                            {isOpen ? (
                              <Minus
                                className="size-4.5 shrink-0 text-[#0668E1]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Plus
                                className="size-4.5 shrink-0 text-[#0668E1]"
                                aria-hidden="true"
                              />
                            )}
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 space-y-2 text-lg leading-relaxed text-[#525252]">
                                  {card.answersRow && (
                                    <div className="grid grid-cols-[68px_1fr] gap-2 border-b border-dashed border-[#DEEDFF] pb-2">
                                      <strong className="text-[#0668E1]">
                                        Answers
                                      </strong>
                                      <span>{card.answersRow}</span>
                                    </div>
                                  )}
                                  <div className="grid grid-cols-[68px_1fr] gap-2">
                                    <strong className="font-semibold text-[#1B1C17]">
                                      See
                                    </strong>
                                    <span className="font-medium">{card.seeRow}</span>
                                  </div>
                                  <div className="grid grid-cols-[68px_1fr] gap-2">
                                    <strong className="font-semibold text-[#1B1C17]">
                                      Act
                                    </strong>
                                    <span className="font-medium">{card.actRow}</span>
                                  </div>
                                  <div className="grid grid-cols-[68px_1fr] gap-2 border-t border-dashed border-[#DEEDFF] pt-2">
                                    <strong className="font-semibold text-[#0668E1]">
                                      Outcome
                                    </strong>
                                    <span className="font-medium">{card.outcomeRow}</span>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Card Footer Action(s) */}
                        {(card.ctaLink || (card.connectedLinks && card.connectedLinks.length > 0)) && (
                          <div className="space-y-3 pt-4">
                            {card.connectedLinks && card.connectedLinks.length > 0 && (
                              <div className="border-t border-[#DEEDFF] pt-3.5">
                                <span className="mb-2 block text-lg font-bold uppercase tracking-widest text-[#727272]">
                                  {card.connectedLinksTitle || "Connected solutions"}
                                </span>
                                <div className="grid gap-1.5">
                                  {card.connectedLinks.map((solLink) => (
                                    <Link
                                      key={solLink.href}
                                      href={solLink.href}
                                      className="flex items-center justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3 py-2 text-lg font-bold text-[#0668E1] transition-colors hover:border-[#B2D0F6] hover:bg-[#EEF6FF]"
                                    >
                                      <span>{solLink.label}</span>
                                      <ArrowUpRight
                                        className="size-3.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}

                            {card.ctaLink && (
                              <div
                                className={
                                  card.connectedLinks && card.connectedLinks.length > 0
                                    ? "pt-1"
                                    : "border-t border-[#DEEDFF] pt-3.5"
                                }
                              >
                                <ActionAnchor
                                  label={card.ctaLink.label}
                                  href={card.ctaLink.href}
                                  external={card.ctaLink.external}
                                  className="inline-flex items-center gap-1.5 text-lg font-bold text-[#0668E1] hover:underline"
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Choose Your Starting Point (Outside Heading/Lead text-base vs Inside Cards text-xl/text-lg) */}
        <section
          id="start"
          aria-labelledby="questions-section-title"
          className="w-full border-t border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(48px,calc(96/1920*100vw),96px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-start gap-[clamp(72px,calc(240/1920*100vw),240px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[0.9fr_1.1fr]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {data.questions.eyebrow}
                </span>
                <h2
                  id="questions-section-title"
                  className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
                >
                  {splitDotLines(data.questions.title)}
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  {data.questions.lead}
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="grid gap-4">
                  {data.questions.items.map((item) => (
                    <a
                      key={item.num}
                      href={item.href}
                      onClick={() => focusSolutionCard(item.href)}
                      className="group grid grid-cols-[1fr_20px] items-center gap-3 rounded-md border border-[#DEEDFF] bg-white px-4 py-4 shadow-web-mini transition-shadow duration-200 hover:shadow-web-medium"
                    >
                      <div>
                        <strong className="block text-xl font-bold leading-snug text-[#1B1C17]">
                          {item.question}
                        </strong>
                        <span className="mt-0.5 block text-lg font-bold text-[#0668E1]">
                          {item.productLabel}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="size-5 text-[#0668E1] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 6: Closing Continuity CTA */}
        <section
          id="get-started"
          aria-labelledby="role-closing-title"
          className="closing-cta-bg w-full overflow-hidden border-t border-[#DEEDFF] border-b-[6px] border-b-[#0668E1] text-[#1B1C17]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-end gap-[clamp(24px,calc(48/1920*100vw),48px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal className="py-[clamp(44px,calc(76/1920*100vw),76px)] text-left">
                <span className="block text-xl font-bold text-[#0668E1]">
                  {data.closing.eyebrow}
                </span>

                <h2
                  id="role-closing-title"
                  className="exo-2 mt-3 text-h1 font-extrabold leading-[1.08] tracking-tight text-[#1B1C17]"
                >
                  {(() => {
                    const words = data.closing.title.split(" ");
                    const last = words.pop();
                    return (
                      <>
                        {words.join(" ")}
                        {last && (
                          <span className="block text-[#0668E1]">{last}</span>
                        )}
                      </>
                    );
                  })()}
                </h2>

                <p className="mt-4 max-w-[540px] text-base font-medium leading-relaxed text-[#303030]">
                  {data.closing.lead}
                </p>

                <ul
                  aria-label={data.closing.highlightAriaLabel}
                  className="mt-6 space-y-3"
                >
                  {[
                    ...data.closing.highlightTop
                      .split(/(?<=\.)\s+/)
                      .map((s) => s.trim())
                      .filter(Boolean),
                    data.closing.highlightBottom,
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-xl font-bold text-[#1B1C17]"
                    >
                      <img
                        src="/icons/tick-gradient-icon.svg"
                        alt=""
                        aria-hidden="true"
                        className="size-6 shrink-0 object-contain"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  {data.roleId === "employer" ? (
                    <GradientButton
                      text={data.closing.primaryCta.label}
                      link={data.closing.primaryCta.href}
                      className="w-full sm:w-fit"
                    />
                  ) : (
                    <a
                      href={data.closing.primaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Get Connect EC on Google Play (opens in a new tab)"
                      className="inline-block rounded-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0668E1]"
                    >
                      <img
                        src="/googleplay-badge.svg"
                        alt="Get it on Google Play"
                        className="h-[52px] w-auto object-contain sm:h-[58px]"
                      />
                    </a>
                  )}
                </div>

                <p className="mt-4 text-lg font-medium text-[#303030]">
                  {data.closing.trustText}{" "}
                  {data.closing.trustLink && (
                    <Link
                      href={data.closing.trustLink.href}
                      className="font-bold text-[#0668E1] underline underline-offset-4 hover:text-[#0052BA]"
                    >
                      {data.closing.trustLink.label}
                    </Link>
                  )}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="min-w-0 self-end">
                <ClosingRolePreview roleId={data.roleId} />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </HomeMotionConfig>
  );
}
