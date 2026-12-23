"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/app/home/MotionReveal";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type LensMode = "within" | "across" | "intelligence";
type ActorId = "employer" | "recruiter" | "candidate";

type ActorPalette = {
  primary: string;
  text: string;
  softBg: string;
  border: string;
  ring: string;
  activeSurface: string;
  activeShadow: string;
  activeSubtext: string;
  hoverBorder: string;
};

const ACTOR_PALETTE: Record<ActorId, ActorPalette> = {
  employer: {
    primary: "#004BA6",
    text: "#004BA6",
    softBg: "#E6F0FD",
    border: "#8BB9F4",
    ring: "ring-[#004BA6]/25",
    activeSurface:
      "border border-[#0668E1] bg-[linear-gradient(180deg,#0074FF_0%,#000689_100%)] text-white",
    activeShadow:
      "shadow-[0_0_16px_rgba(0,75,166,0.34),0_10px_28px_rgba(0,58,133,0.3)]",
    activeSubtext: "text-[#DEEDFF]",
    hoverBorder: "hover:border-[#004BA6]",
  },
  recruiter: {
    primary: "#0668E1",
    text: "#0668E1",
    softBg: "#EEF6FF",
    border: "#B2D0F6",
    ring: "ring-[#0075FF]/25",
    activeSurface:
      "border border-[#0668E1] bg-[linear-gradient(180deg,#0074FF_0%,#000689_100%)] text-white",
    activeShadow:
      "shadow-[0_0_16px_rgba(0,117,255,0.32),0_10px_28px_rgba(6,104,225,0.28)]",
    activeSubtext: "text-[#DEEDFF]",
    hoverBorder: "hover:border-[#0668E1]",
  },
  candidate: {
    primary: "#3D94FF",
    text: "#0668E1",
    softBg: "#F2F8FF",
    border: "#C9E0FC",
    ring: "ring-[#3D94FF]/25",
    activeSurface:
      "border border-[#0668E1] bg-[linear-gradient(180deg,#0074FF_0%,#000689_100%)] text-white",
    activeShadow:
      "shadow-[0_0_16px_rgba(61,148,255,0.32),0_10px_28px_rgba(6,104,225,0.26)]",
    activeSubtext: "text-[#EEF6FF]",
    hoverBorder: "hover:border-[#3D94FF]",
  },
};

const MODE_PALETTE: Record<
  LensMode,
  {
    accentHex: string;
    accentBar: string;
    activeCard: string;
    badgeActive: string;
    badgeIdle: string;
    subheadText: string;
    tabActive: string;
    progressBar: string;
    stepNum: string;
  }
> = {
  within: {
    accentHex: "#3D94FF",
    accentBar: "bg-[#0668E1]",
    activeCard:
      "border-[#DEEDFF]  shadow-web-medium",
    badgeActive: "bg-[#2585FF] text-white",
    badgeIdle: "bg-[#F2F8FF] text-[#0668E1]",
    subheadText: "text-[#0668E1]",
    tabActive: "bg-[#0668E1] text-white shadow-web-mini",
    progressBar: "bg-[linear-gradient(90deg,#5AA7FF_0%,#2585FF_100%)]",
    stepNum: "text-[#0668E1]",
  },
  across: {
    accentHex: "#0668E1",
    accentBar: "bg-[#0668E1]",
    activeCard:
      "border-[#DEEDFF]  shadow-web-medium",
    badgeActive: "bg-[#0668E1] text-white",
    badgeIdle: "bg-[#EEF6FF] text-[#0668E1]",
    subheadText: "text-[#0668E1]",
    tabActive: "bg-[#0668E1] text-white shadow-web-mini",
    progressBar: "bg-[linear-gradient(90deg,#0075FF_0%,#0668E1_100%)]",
    stepNum: "text-[#0668E1]",
  },
  intelligence: {
    accentHex: "#004BA6",
    accentBar: "bg-[#0668E1]",
    activeCard:
      "border-[#DEEDFF]  shadow-web-medium",
    badgeActive: "bg-[#004BA6] text-white",
    badgeIdle: "bg-[#E6F0FD] text-[#004BA6]",
    subheadText: "text-[#004BA6]",
    tabActive: "bg-[#0668E1] text-white shadow-web-mini",
    progressBar: "bg-[linear-gradient(90deg,#0668E1_0%,#004BA6_100%)]",
    stepNum: "text-[#004BA6]",
  },
};

type StepItem = {
  title: string;
  question: string;
};

type ActorConfig = {
  id: ActorId;
  name: string;
  subtitle: string;
  summary: string;
  vertexPosition: string;
  ringCx: number;
  ringCy: number;
  spokeX1: number;
  spokeY1: number;
  withinSteps: StepItem[];
};

const PILLAR_CARDS: {
  mode: LensMode;
  badge: string;
  title: string;
  subhead: string;
  copy: string;
}[] = [
    {
      mode: "within",
      badge: "Alignment Within",
      title: "Alignment Within",
      subhead: "Head, Heart, Hand. In Harmony.",
      copy: "Each actor understands the context, forms an intent and acts on that intent as hiring conditions change.",
    },
    {
      mode: "across",
      badge: "Alignment Across",
      title: "Alignment Across",
      subhead: "Employers. Recruiters. Candidates. In Sync.",
      copy: "Candidate responses and recruiter follow-through stay connected through Connect EC, informing employer hiring priorities.",
    },
    {
      mode: "intelligence",
      badge: "Alignment Intelligence",
      title: "Alignment Intelligence",
      subhead: "Alignment Within. Alignment Across. Actively Sustained.",
      copy: "Recognizes shifts in alignment, evaluates coherence, and enables timely adaptation before continuity breaks.",
    },
  ];

const ACTORS: Record<ActorId, ActorConfig> = {
  employer: {
    id: "employer",
    name: "Employer",
    subtitle: "Hiring Strategy",
    summary: "Anchors business need, role scope & hiring outcome.",
    vertexPosition: "left-[50%] top-[14.8%]",
    ringCx: 300,
    ringCy: 62,
    spokeX1: 300,
    spokeY1: 62,
    withinSteps: [
      {
        title: "Context",
        question:
          "Do leadership and hiring managers share a clear, current understanding of role scope and operating conditions?",
      },
      {
        title: "Intention",
        question:
          "Are hiring priorities, policies, and work arrangements genuinely consistent with business strategy?",
      },
      {
        title: "Action",
        question:
          "Do communicated requirements, offers, and timelines reflect what the organization can reliably sustain?",
      },
    ],
  },
  recruiter: {
    id: "recruiter",
    name: "Recruiter",
    subtitle: "Talent Acquisition",
    summary: "Translates requirements into a coherent search strategy.",
    vertexPosition: "left-[17%] top-[83.8%]",
    ringCx: 102,
    ringCy: 352,
    spokeX1: 102,
    spokeY1: 352,
    withinSteps: [
      {
        title: "Context",
        question:
          "Does the recruitment team understand the role requirements and candidate responses recorded in Connect EC?",
      },
      {
        title: "Intention",
        question:
          "Are ownership, response standards, and evaluation commitments clearly held across the team?",
      },
      {
        title: "Action",
        question:
          "Do outreach, scheduling, and follow-through remain coherent as hiring conditions evolve?",
      },
    ],
  },
  candidate: {
    id: "candidate",
    name: "Candidate",
    subtitle: "Career Progress",
    summary: "Weighs the opportunity against career goals & expectations.",
    vertexPosition: "left-[83%] top-[83.8%]",
    ringCx: 498,
    ringCy: 352,
    spokeX1: 498,
    spokeY1: 352,
    withinSteps: [
      {
        title: "Context",
        question:
          "Do I clearly understand the role's realities, expectations, and long-term trajectory?",
      },
      {
        title: "Intention",
        question:
          "Does this opportunity remain compatible with my career direction, values, and personal commitments?",
      },
      {
        title: "Action",
        question:
          "Do my communicated decisions and follow-through accurately reflect my current priorities?",
      },
    ],
  },
};

const ACROSS_CONFIG = {
  hubTop: "Across",
  hubMain: "Coordination",
  hubSub: "Across all three",
  focusTitle: "All Three Actors",
  focusSub: "Employer, Recruiter & Candidate in sync.",
  hint: "The triangle represents the three actors conceptually. Connect EC carries recorded signals that inform follow-up and employer strategy.",
  steps: [
    {
      title: "Expectations",
      question:
        "Do recorded candidate responses and recruiter updates reflect the expectations for the role?",
    },
    {
      title: "Priorities",
      question:
        "Do the signals available in Connect EC reflect current hiring priorities and commitments?",
    },
    {
      title: "Actions",
      question:
        "Do recruiter follow-ups and employer reviews of recorded signals support the next hiring action?",
    },
  ],
};

const INTELLIGENCE_EXAMPLES: Record<
  ActorId,
  { title: string; summary: string; steps: StepItem[] }
> = {
  candidate: {
    title: "For Candidates",
    summary:
      "An interview is complete, but feedback or the status is delayed or unclear.",
    steps: [
      {
        title: "Change detected",
        question:
          "The interview has taken place, but the candidate has not received a clear outcome or update.",
      },
      {
        title: "Implications assessed",
        question:
          "Without a clear status, the candidate cannot tell whether to prepare for a next stage or redirect attention to other opportunities.",
      },
      {
        title: "Connect EC Intervention",
        question:
          "The recruiter can communicate the available status, feedback and next step through Connect EC.",
      },
    ],
  },
  recruiter: {
    title: "For Recruiters",
    summary:
      "Candidate responses or commitment change as the interview approaches.",
    steps: [
      {
        title: "Change detected",
        question:
          "The candidate’s response pattern or engagement has shifted before the scheduled interview.",
      },
      {
        title: "Implications assessed",
        question:
          "Participation is at risk, and the time available to confirm or adjust the interview is narrowing.",
      },
      {
        title: "Connect EC Intervention",
        question:
          "Review the available intervention window in Connect EC so the recruiter can follow up with the candidate.",
      },
    ],
  },
  employer: {
    title: "For Employers",
    summary:
      "Hiring progress or joining commitments shift against the target.",
    steps: [
      {
        title: "Change detected",
        question:
          "Current hiring progress is moving away from the target, or an accepted offer shows a change in joining intent.",
      },
      {
        title: "Implications assessed",
        question:
          "The target may be affected, and specific roles or joining commitments may need timely attention.",
      },
      {
        title: "Connect EC Intervention",
        question:
          "Review target progress and recorded candidate and recruiter signals in Connect EC to identify roles that may need attention.",
      },
    ],
  },
};

const ACTOR_AVATARS: Record<ActorId, { src: string; alt: string }> = {
  employer: { src: "/icons/employer-round-icon.svg", alt: "Employer" },
  recruiter: { src: "/icons/recruiters-round-icon.svg", alt: "Recruiter" },
  candidate: { src: "/icons/candidate-round-icon.svg", alt: "Candidate" },
};

function ActorChipIcon({ actor }: { actor: ActorId }) {
  const item = ACTOR_AVATARS[actor];
  return (
    <img
      src={item.src}
      alt={item.alt}
      className="size-full object-contain"
    />
  );
}

export default function ContinuityTriadSection() {
  const [currentMode, setCurrentMode] = useState<LensMode>("within");
  const [currentActor, setCurrentActor] = useState<ActorId>("employer");
  const [currentStep, setCurrentStep] = useState<number>(0);

  const stepsLength =
    currentMode === "within"
      ? ACTORS[currentActor].withinSteps.length
      : currentMode === "intelligence"
        ? INTELLIGENCE_EXAMPLES[currentActor].steps.length
        : ACROSS_CONFIG.steps.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsLength);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [currentMode, currentActor, currentStep, stepsLength]);

  const handleSelectMode = (mode: LensMode) => {
    setCurrentMode(mode);
    setCurrentStep(0);
  };

  const handleSelectActor = (actor: ActorId) => {
    setCurrentActor(actor);
    if (currentMode !== "within" && currentMode !== "intelligence") {
      setCurrentMode("within");
    }
    setCurrentStep(0);
  };

  const showFlowEdges =
    currentMode === "across" || currentMode === "intelligence";

  const hubMeta =
    currentMode === "within"
      ? {
        top: "Within",
        main: "Coherence",
        sub: "Inside each actor",
        hint: "Select Employer, Recruiter, or Candidate in the triangle to inspect internal coherence.",
      }
      : currentMode === "intelligence"
        ? {
          top: "Intelligence",
          main: "Continuity",
          sub: "Early drift detection",
          hint: "Click Employer, Recruiter, or Candidate in the triangle to switch scenarios.",
        }
        : {
          top: ACROSS_CONFIG.hubTop,
          main: ACROSS_CONFIG.hubMain,
          sub: ACROSS_CONFIG.hubSub,
          hint: ACROSS_CONFIG.hint,
        };

  const inspector =
    currentMode === "within"
      ? {
        title: `${ACTORS[currentActor].name} Focus`,
        summary: ACTORS[currentActor].summary,
        steps: ACTORS[currentActor].withinSteps,
      }
      : currentMode === "intelligence"
        ? INTELLIGENCE_EXAMPLES[currentActor]
        : {
          title: ACROSS_CONFIG.focusTitle,
          summary: ACROSS_CONFIG.focusSub,
          steps: ACROSS_CONFIG.steps,
        };

  const activeStep = inspector.steps[currentStep] || inspector.steps[0];

  return (
    <section
      id="continuity-triad-section"
      aria-labelledby="continuity-triad-title"
      className="w-full overflow-x-clip bg-[#F2F8FF] py-[clamp(36px,6vw,76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          {/* Centered Section Header */}
          <Reveal className="mx-auto mb-[clamp(24px,4vw,44px)] max-w-[1200px] text-center">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-xs text-xl font-bold uppercase tracking-widest text-[#0668E1]">
              HOW ALIGNMENT PRESERVES CONTINUITY
            </span>
            <h2
              id="continuity-triad-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Begins Within. Continues Across.
              <span className="text-primary block"> Actively Sustained</span>
            </h2>
            <p className="text-h6 font-medium mt-sm">Alignment is the structural condition that enables behavioural continuity to remain coherent through change.</p>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-[clamp(20px,3vw,32px)] lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left Column: Alignment Definition + 3 Interactive Pillar Cards */}
            <Reveal delay={0.06} className="order-2 min-w-0 lg:order-1">
              <div
                role="tablist"
                aria-label="Alignment Pillars"
                className="flex min-w-0 flex-col gap-md"
              >


                {/* 3 Interactive Pillar Cards */}
                {PILLAR_CARDS.map((card) => {
                  const isActive = currentMode === card.mode;
                  const modeStyle = MODE_PALETTE[card.mode];

                  return (
                    <button
                      key={card.mode}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectMode(card.mode)}
                      className={`relative flex w-full cursor-pointer flex-col overflow-hidden rounded-md border p-[clamp(16px,2.2vw,24px)] text-left transition-all duration-200 ${isActive
                        ? modeStyle.activeCard
                        : "border-[#DEEDFF] bg-white shadow-web-mini hover:-translate-y-0.5 hover:border-[#B2D0F6] hover:shadow-web-small"
                        }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-[4px] transition-colors duration-200 ${isActive ? modeStyle.accentBar : "bg-transparent"
                          }`}
                      />
                      <h3 className="mb-1 text-h5 font-bold tracking-tight text-[#0668E1]">
                        {card.title}
                      </h3>
                      <p className="mb-1.5 text-base font-bold text-[#2C2C2C]">
                        {card.subhead}
                      </p>
                      <p className="text-xl font-medium leading-relaxed text-[#525252]">
                        {card.copy}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Right Column: Interactive Triangle Alignment Lens (Project Theme Colors) */}
            <Reveal delay={0.14} className="order-1 min-w-0 lg:order-2">
              <div
                aria-live="polite"
                className="relative min-w-0 overflow-hidden rounded-lg border border-[#B2D0F6] bg-white text-[#1B1C17] shadow-web-medium p-md"
              >
                <div className="relative z-10">
                  {/* Segmented Mode Toggle */}
                  <div className="mb-2 flex justify-center">
                    <div
                      role="tablist"
                      aria-label="Triangle Lens Mode"
                      className="inline-flex flex-wrap justify-center gap-1 rounded-sm  bg-[#F9F9F9] p-xs"
                    >
                      {PILLAR_CARDS.map((card) => {
                        const isActive = currentMode === card.mode;
                        const modeStyle = MODE_PALETTE[card.mode];
                        return (
                          <button
                            key={card.mode}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleSelectMode(card.mode)}
                            className={`cursor-pointer rounded-xs px-2.5 py-1 text-sm font-bold transition-all duration-200 sm:px-[clamp(10px,1.5vw,16px)] sm:py-1.5 sm:text-xl ${isActive
                              ? modeStyle.tabActive
                              : "text-[#525252] hover:text-[#0668E1]"
                              }`}
                          >
                            {card.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Drift Signal Pill (Intelligence Mode) */}
                  <div className="mb-1 flex min-h-[26px] justify-center">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1] transition-all duration-300 sm:text-lg ${currentMode === "intelligence"
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                        }`}
                    >

                      <span>Drift Signal Monitoring · Active Adaptation</span>
                    </div>
                  </div>

                  {/* SVG + Actor Vertices Triangle Canvas */}
                  <div className="relative mx-auto my-[clamp(4px,calc(10/1920*100vw),10px)] aspect-[600/470] w-full max-w-[560px] sm:aspect-[600/420]">
                    <svg
                      viewBox="0 0 600 420"
                      aria-hidden="true"
                      className="absolute inset-0 size-full overflow-visible"
                    >
                      <defs>
                        <linearGradient
                          id="triadBaseGrad"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#0074FF" />
                          <stop offset="100%" stopColor="#000689" />
                        </linearGradient>
                      </defs>

                      {/* Outer Triad Connecting Employer, Recruiter, Candidate */}
                      <path
                        d="M300 62 L102 352 L498 352 Z"
                        fill="none"
                        stroke={
                          currentMode === "within"
                            ? "#DEEDFF"
                            : "url(#triadBaseGrad)"
                        }
                        strokeWidth={3}
                        opacity={1}
                        strokeDasharray="10 8"
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showFlowEdges ? "animate-triad-flow" : ""
                          }`}
                      />

                      {/* Spokes */}
                      {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                        const isSelected = actor.id === currentActor;
                        const isSpokeActive =
                          currentMode === "within"
                            ? isSelected
                            : currentMode === "intelligence"
                              ? isSelected
                              : false;

                        return (
                          <line
                            key={actor.id}
                            x1={actor.spokeX1}
                            y1={actor.spokeY1}
                            x2={300}
                            y2={240}
                            stroke={isSpokeActive ? "#0668E1" : "#B2D0F6"}
                            strokeWidth={2}
                            strokeDasharray="4 5"
                            opacity={1}
                            className="transition-colors duration-300 ease-out"
                          />
                        );
                      })}
                    </svg>

                    {/* Interactive Actor Vertices */}
                    {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                      const isSelected = actor.id === currentActor;
                      const palette = ACTOR_PALETTE[actor.id];
                      const isHighlighted =
                        (currentMode === "within" ||
                          currentMode === "intelligence") &&
                        isSelected;
                      const isAcross = currentMode === "across";
                      const isBrandActive = isHighlighted || isAcross;
                      const showOuterActive =
                        (currentMode === "within" ||
                          currentMode === "intelligence") &&
                        isSelected;

                      return (
                        <div
                          key={actor.id}
                          className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 p-[8px] ${actor.vertexPosition}`}
                        >
                          {(showOuterActive || currentMode === "intelligence") && (
                            <svg
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 size-full overflow-visible"
                            >
                              <rect
                                x={1}
                                y={1}
                                rx={12}
                                ry={12}
                                fill="none"
                                stroke={showOuterActive ? "#0668E1" : "#B2D0F6"}
                                strokeWidth={showOuterActive ? 2 : 1.5}
                                strokeDasharray="10 8"
                                style={{
                                  width: "calc(100% - 2px)",
                                  height: "calc(100% - 2px)",
                                }}
                                className={`transition-colors duration-300 ${showOuterActive ? "animate-triad-flow" : ""
                                  }`}
                              />
                            </svg>
                          )}
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelectActor(actor.id)}
                            className={`relative z-10 flex w-[clamp(80px,24.5vw,106px)] cursor-pointer items-center gap-1 rounded-sm border px-1.5 py-1 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[clamp(172px,14.8vw,206px)] sm:gap-2 sm:px-3 sm:py-2 ${isBrandActive
                              ? palette.activeSurface
                              : "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini"
                              }`}
                          >
                            <span
                              className={`flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-sm border transition-colors sm:size-9 ${isBrandActive
                                ? "border-white/80 bg-white"
                                : "border-[#DEEDFF] bg-[#F2F8FF]"
                                }`}
                            >
                              <ActorChipIcon actor={actor.id} />
                            </span>
                            <span className="min-w-0">
                              <strong
                                className={`block truncate text-xs font-bold leading-tight sm:text-base ${isBrandActive ? "text-white" : "text-[#1B1C17]"
                                  }`}
                              >
                                {actor.name}
                              </strong>
                              <small
                                className={`hidden whitespace-nowrap text-lg font-medium sm:block ${isBrandActive
                                  ? palette.activeSubtext
                                  : "text-[#525252]"
                                  }`}
                              >
                                {actor.subtitle}
                              </small>
                            </span>
                          </button>
                        </div>
                      );
                    })}

                    {/* Center Hub */}
                    <div
                      className={`absolute left-1/2 top-[57%] z-10 size-[clamp(86px,22vw,106px)] -translate-x-1/2 -translate-y-1/2 rounded-full p-[1px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:size-[clamp(96px,13.5vw,144px)] ${
                        currentMode === "across"
                          ? "bg-[#B2D0F6] shadow-none"
                          : currentActor === "employer"
                            ? "bg-[linear-gradient(180deg,#006AE9_0%,#AAD1FA_100%)] shadow-[0px_0px_30px_5px_#0668E11A]"
                            : currentActor === "recruiter"
                              ? "bg-[linear-gradient(62.69deg,#006AE9_12.52%,#A5CDF9_86.66%)] shadow-[0px_0px_30px_5px_#0668E11A]"
                              : "bg-[linear-gradient(297.31deg,#006AE9_12.52%,#A5CDF9_86.66%)] shadow-[0px_0px_30px_5px_#0668E11A]"
                      }`}
                    >
                      <div className="flex size-full flex-col items-center justify-center rounded-full bg-[#FFFFFF] p-1 text-center sm:p-3">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentMode}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                            className="flex flex-col items-center"
                          >
                            <span className="text-[8px] font-bold uppercase tracking-wider text-[#1B1C17] sm:text-sm">
                              {hubMeta.top}
                            </span>
                            <strong className="mt-0.5 text-[10px] font-extrabold leading-tight text-[#0668E1] sm:text-xl">
                              {hubMeta.main}
                            </strong>
                            <em className="mt-0.5 text-[8px] font-medium not-italic leading-tight text-[#525252] sm:text-xs">
                              {hubMeta.sub}
                            </em>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Inspector Card Directly Below Triangle */}
                  <div className="rounded-md border border-[#DEEDFF] bg-[#FFFFFF] p-[clamp(14px,1.8vw,20px)] shadow-web-mini transition-all duration-300">
                    <div className="mb-3 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
                      <div className="text-base font-extrabold uppercase tracking-wide text-[#0668E1]">
                        {inspector.title}
                      </div>
                      <span className="text-lg font-medium text-[#727272] sm:min-h-[1.4em] sm:text-right">
                        {inspector.summary}
                      </span>
                    </div>

                    <div
                      role="group"
                      aria-label="Alignment progression steps"
                      className="mb-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                    >
                      {inspector.steps.map((step, index) => {
                        const isActiveStep = currentStep === index;
                        return (
                          <button
                            key={step.title}
                            type="button"
                            aria-pressed={isActiveStep}
                            onClick={() => setCurrentStep(index)}
                            className={`flex cursor-pointer items-center gap-2 rounded-sm px-3.5 py-2.5 text-left transition-colors duration-200 ${isActiveStep
                              ? "border border-[#0668E1] bg-[#0668E11A] text-[#0668E1]"
                              : "border-[0.5px] border-[#DEEDFF] bg-[#FFFFFF] text-[#1B1C17] hover:border-[#B2D0F6]"
                              }`}
                          >
                            <span
                              className={`shrink-0 text-xl font-bold ${isActiveStep ? "text-[#0668E1]" : "text-[#1B1C17]"
                                }`}
                            >
                              {index + 1}
                            </span>
                            <strong
                              className={`text-xl font-bold leading-snug ${isActiveStep ? "text-[#0668E1]" : "text-[#1B1C17]"
                                }`}
                            >
                              {step.title}
                            </strong>
                          </button>
                        );
                      })}
                    </div>

                    <div className="min-h-[4.2em] text-xl leading-relaxed text-[#303030] sm:min-h-[3.2em]">
                      <strong className="text-[#1B1C17]">
                        {activeStep.title}:
                      </strong>{" "}
                      {activeStep.question}
                    </div>
                  </div>

                  <p className="mt-2.5 min-h-[1.4em] text-lg font-medium text-[#727272]">
                    {hubMeta.hint}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
