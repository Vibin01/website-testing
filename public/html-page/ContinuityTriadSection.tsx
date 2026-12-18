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
      "border-[#004BA6] bg-[linear-gradient(203.87deg,#0668E1_15.37%,#003A85_84.69%)] text-white",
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
      "border-[#0668E1] bg-[linear-gradient(203.87deg,#0075FF_15.37%,#0056C4_84.69%)] text-white",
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
      "border-[#3D94FF] bg-[linear-gradient(203.87deg,#5AA7FF_15.37%,#0668E1_84.69%)] text-white",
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
    accentBar: "bg-[#3D94FF]",
    activeCard:
      "border-[#3D94FF] bg-[linear-gradient(135deg,#FFFFFF_0%,#F2F8FF_100%)] shadow-web-medium",
    badgeActive: "bg-[#2585FF] text-white",
    badgeIdle: "bg-[#F2F8FF] text-[#0668E1]",
    subheadText: "text-[#0668E1]",
    tabActive:
      "bg-[linear-gradient(203.87deg,#5AA7FF_15.37%,#0668E1_84.69%)] text-white shadow-web-mini",
    progressBar: "bg-[linear-gradient(90deg,#5AA7FF_0%,#2585FF_100%)]",
    stepNum: "text-[#0668E1]",
  },
  across: {
    accentHex: "#0668E1",
    accentBar: "bg-[#0668E1]",
    activeCard:
      "border-[#0668E1] bg-[linear-gradient(135deg,#FFFFFF_0%,#EEF6FF_100%)] shadow-web-medium",
    badgeActive: "bg-[#0668E1] text-white",
    badgeIdle: "bg-[#EEF6FF] text-[#0668E1]",
    subheadText: "text-[#0668E1]",
    tabActive:
      "bg-[linear-gradient(203.87deg,#0075FF_15.37%,#0056C4_84.69%)] text-white shadow-web-mini",
    progressBar: "bg-[linear-gradient(90deg,#0075FF_0%,#0668E1_100%)]",
    stepNum: "text-[#0668E1]",
  },
  intelligence: {
    accentHex: "#004BA6",
    accentBar: "bg-[#004BA6]",
    activeCard:
      "border-[#004BA6] bg-[linear-gradient(135deg,#FFFFFF_0%,#E6F0FD_100%)] shadow-web-medium",
    badgeActive: "bg-[#004BA6] text-white",
    badgeIdle: "bg-[#E6F0FD] text-[#004BA6]",
    subheadText: "text-[#004BA6]",
    tabActive:
      "bg-[linear-gradient(203.87deg,#0668E1_15.37%,#003A85_84.69%)] text-white shadow-web-mini",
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

export default function ContinuityTriadSectionClone() {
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
        <div className="px-[clamp(16px,5vw,64px)]">
          {/* Centered Section Header */}
          <Reveal className="mx-auto mb-[clamp(24px,4vw,44px)] max-w-[780px] text-center">
            <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
              HOW ALIGNMENT PRESERVES CONTINUITY
            </span>
            <h2
              id="continuity-triad-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Begins Within. Continues Across. Actively Sustained.
            </h2>
          </Reveal>

          {/* Two-Column HTML Section 2 Layout */}
          <div className="grid grid-cols-1 items-start gap-[clamp(20px,3vw,32px)] lg:grid-cols-[0.95fr_1.1fr]">
            {/* Left Column: Alignment Definition + 3 Interactive Pillar Cards */}
            <Reveal delay={0.06} className="min-w-0">
              <div
                role="tablist"
                aria-label="Alignment Pillars"
                className="flex min-w-0 flex-col gap-md"
              >
                {/* The Alignment Definition Box */}
                <div className="relative overflow-hidden rounded-md border border-[#B2D0F6] bg-[linear-gradient(135deg,#EEF6FF_0%,#F8FBFF_100%)] py-[clamp(14px,2vw,20px)] pr-[clamp(16px,2.2vw,22px)] pl-[clamp(18px,2.4vw,24px)] text-left shadow-web-mini">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[5px] bg-[#0668E1]"
                  />
                  <span className="mb-2 inline-block rounded-full bg-[#0668E1] px-3 py-0.5 text-sm font-bold uppercase tracking-wider text-white">
                    The Alignment Definition
                  </span>
                  <p className="text-xl font-semibold leading-snug text-[#1B1C17]">
                    Alignment is the structural condition that enables behavioural
                    continuity to remain coherent through change.
                  </p>
                </div>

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
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${isActive
                            ? modeStyle.badgeActive
                            : modeStyle.badgeIdle
                            }`}
                        >
                          {card.badge}
                        </span>
                      </div>
                      <h3 className="mb-1 text-h5 font-bold tracking-tight text-[#1B1C17]">
                        {card.title}
                      </h3>
                      <p className={`mb-1.5 text-base font-bold ${modeStyle.subheadText}`}>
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
            <Reveal delay={0.14} className="min-w-0">
              <div
                aria-live="polite"
                className="relative min-w-0 overflow-hidden rounded-md border border-[#B2D0F6] bg-[radial-gradient(circle_at_50%_38%,rgba(6,104,225,0.14)_0%,rgba(178,208,246,0.1)_36%,transparent_66%),radial-gradient(circle_at_85%_82%,rgba(0,117,255,0.08)_0%,transparent_48%),radial-gradient(circle_at_15%_82%,rgba(6,104,225,0.08)_0%,transparent_48%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_58%,#E8F2FF_100%)] p-[clamp(12px,1.5vw,18px)] text-[#1B1C17] shadow-web-medium"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#0075FF_0%,#0668E1_50%,#004BA6_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(6, 104, 225, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 104, 225, 0.035) 1px, transparent 1px)",
                    backgroundSize: "52px 52px",
                    maskImage:
                      "radial-gradient(ellipse at 50% 45%, black 35%, transparent 88%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse at 50% 45%, black 35%, transparent 88%)",
                  }}
                />
                <div className="relative z-10">
                  {/* Segmented Mode Toggle */}
                  <div className="mb-2 flex justify-center">
                    <div
                      role="tablist"
                      aria-label="Triangle Lens Mode"
                      className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-[#DEEDFF] bg-[#EEF6FF] p-1"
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
                            className={`cursor-pointer rounded-full px-2.5 py-1 text-sm font-bold transition-all duration-200 sm:px-[clamp(10px,1.5vw,16px)] sm:py-1.5 sm:text-xl ${isActive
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
                      className={`inline-flex items-center gap-2 rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1] transition-all duration-300 sm:text-lg ${currentMode === "intelligence"
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                        }`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-[#0668E1] animate-pulse"
                      />
                      <span>Drift Signal Monitoring · Active Adaptation</span>
                    </div>
                  </div>

                  {/* SVG + Actor Vertices Triangle Canvas */}
                  <div className="relative mx-auto my-[clamp(16px,2.5vw,28px)] aspect-[600/470] w-full max-w-[560px] sm:aspect-[600/420]">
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
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#004BA6" />
                          <stop offset="50%" stopColor="#0668E1" />
                          <stop offset="100%" stopColor="#3D94FF" />
                        </linearGradient>
                      </defs>

                      {/* Outer Triad Connecting Employer, Recruiter, Candidate */}
                      <path
                        d="M300 62 L102 352 L498 352 Z"
                        fill="none"
                        stroke="url(#triadBaseGrad)"
                        strokeWidth={showFlowEdges ? 3.2 : 1.8}
                        opacity={showFlowEdges ? 0.95 : 0.28}
                        strokeDasharray={showFlowEdges ? "10 8" : undefined}
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showFlowEdges ? "animate-triad-flow" : ""
                          }`}
                      />

                      {/* Spokes + Orbit Rings */}
                      {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                        const isSelected = actor.id === currentActor;
                        const palette = ACTOR_PALETTE[actor.id];
                        const showRing =
                          (currentMode === "within" && isSelected) ||
                          currentMode === "intelligence";
                        const spokeOpacity =
                          currentMode === "within"
                            ? isSelected
                              ? 0.72
                              : 0.22
                            : currentMode === "intelligence"
                              ? 0.48
                              : 0.26;

                        return (
                          <g key={actor.id}>
                            <line
                              x1={actor.spokeX1}
                              y1={actor.spokeY1}
                              x2={300}
                              y2={240}
                              stroke={palette.primary}
                              strokeWidth="1.5"
                              strokeDasharray="4 5"
                              opacity={spokeOpacity}
                              className="transition-opacity duration-500 ease-out"
                            />
                            <g
                              transform={`translate(${actor.ringCx}, ${actor.ringCy})`}
                            >
                              <circle
                                cx={0}
                                cy={0}
                                r="56"
                                fill="none"
                                stroke={palette.primary}
                                strokeWidth="2"
                                strokeDasharray="16 10"
                                opacity={
                                  showRing
                                    ? currentMode === "intelligence"
                                      ? 0.7
                                      : 0.92
                                    : 0
                                }
                                className="transition-opacity duration-500 ease-out motion-reduce:animate-none animate-[spin_18s_linear_infinite]"
                              />
                            </g>
                          </g>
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
                      const isDimmed =
                        (currentMode === "within" ||
                          currentMode === "intelligence") &&
                        !isSelected;

                      return (
                        <div
                          key={actor.id}
                          className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 ${actor.vertexPosition}`}
                        >
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelectActor(actor.id)}
                            className={`flex w-[clamp(80px,24.5vw,106px)] cursor-pointer items-center gap-1 rounded-md border px-1.5 py-1 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] sm:w-[clamp(172px,14.8vw,206px)] sm:gap-2 sm:px-3 sm:py-2 ${isBrandActive
                              ? `${palette.activeSurface} ring-1 ${palette.ring} ${palette.activeShadow}`
                              : `border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini ${palette.hoverBorder}`
                              } ${isDimmed ? "opacity-75 hover:opacity-100" : "opacity-100"}`}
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
                    <div className="animate-circle-glow absolute left-1/2 top-[57%] z-10 flex size-[clamp(64px,17vw,84px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-[linear-gradient(193.87deg,#0075FF_25.37%,#004BA6_81.69%)] p-1 text-center ring-2 ring-[#B2D0F6] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:size-[clamp(96px,13.5vw,144px)] sm:p-3">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentMode}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                          className="flex flex-col items-center"
                        >
                          <span className="text-4xs font-bold uppercase tracking-wider text-[#DEEDFF] sm:text-sm">
                            {hubMeta.top}
                          </span>
                          <strong className="mt-0.5 text-sm font-extrabold leading-tight text-white sm:text-xl">
                            {hubMeta.main}
                          </strong>
                          <em className="mt-0.5 text-5xs font-medium not-italic leading-tight text-[#EEF6FF] sm:text-xs">
                            {hubMeta.sub}
                          </em>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Inspector Card Directly Below Triangle */}
                  <div className="rounded-md border border-[#B2D0F6]/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.92)_0%,rgba(242,248,255,0.96)_100%)] p-[clamp(12px,1.6vw,16px)] shadow-web-mini backdrop-blur-xs transition-all duration-300">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${currentMode}-${currentActor}-header`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -3 }}
                        transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                        className="mb-2 flex flex-col items-start justify-between gap-1 border-b border-[#DEEDFF] pb-1.5 sm:flex-row sm:items-center"
                      >
                        <div className="inline-flex items-center gap-2 text-h6 font-bold text-[#1B1C17]">
                          <span
                            aria-hidden="true"
                            className="size-2.5 rounded-full transition-colors duration-300"
                            style={{
                              backgroundColor:
                                currentMode === "across"
                                  ? "#0668E1"
                                  : ACTOR_PALETTE[currentActor].primary,
                            }}
                          />
                          <span>{inspector.title}</span>
                        </div>
                        <span className="text-xl font-medium text-[#525252] sm:text-right">
                          {inspector.summary}
                        </span>
                      </motion.div>
                    </AnimatePresence>

                    <div
                      role="group"
                      aria-label="Alignment progression steps"
                      className="mb-2 grid grid-cols-1 gap-2 sm:grid-cols-3"
                    >
                      {inspector.steps.map((step, index) => {
                        const isActiveStep = currentStep === index;
                        const modeStyle = MODE_PALETTE[currentMode];
                        return (
                          <button
                            key={step.title}
                            type="button"
                            aria-pressed={isActiveStep}
                            onClick={() => setCurrentStep(index)}
                            className={`relative cursor-pointer overflow-hidden rounded-md border px-3 py-2 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActiveStep
                              ? "border-[#0668E1] bg-white text-[#1B1C17] shadow-web-mini"
                              : "border-[#DEEDFF] bg-white/75 text-[#525252] hover:border-[#B2D0F6] hover:bg-white"
                              }`}
                            style={
                              isActiveStep
                                ? { borderColor: modeStyle.accentHex }
                                : undefined
                            }
                          >
                            {isActiveStep && (
                              <span
                                key={`${currentMode}-${currentActor}-${currentStep}`}
                                aria-hidden="true"
                                className={`animate-step-progress absolute inset-x-0 top-0 h-[3px] ${modeStyle.progressBar}`}
                              />
                            )}
                            <div
                              className={`mb-0.5 flex items-center justify-between text-xl font-bold transition-colors duration-300 ${modeStyle.stepNum}`}
                            >
                              <span>0{index + 1}</span>
                              {index < 2 && <span aria-hidden="true">→</span>}
                            </div>
                            <strong className="block text-base font-bold leading-snug text-[#1B1C17]">
                              {step.title}
                            </strong>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${currentMode}-${currentActor}-${currentStep}`}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                        className="min-h-[40px] text-base leading-relaxed text-[#303030]"
                      >
                        <strong className="text-[#1B1C17]">
                          {activeStep.title}:
                        </strong>{" "}
                        {activeStep.question}
                      </motion.div>
                    </AnimatePresence>

                    <p className="mt-1 text-xl font-medium text-[#0668E1]">
                      {hubMeta.hint}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
