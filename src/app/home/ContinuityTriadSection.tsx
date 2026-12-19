"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./MotionReveal";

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

const HUB_HINTS = [
  "Select Employer, Recruiter, or Candidate in the triangle to inspect internal coherence.",
  "Click Employer, Recruiter, or Candidate in the triangle to switch scenarios.",
  ACROSS_CONFIG.hint,
];

const ALL_INSPECTOR_STATES = [
  ...(Object.values(ACTORS) as ActorConfig[]).map((a) => ({
    title: `${a.name} Focus`,
    summary: a.summary,
    steps: a.withinSteps,
  })),
  ...Object.values(INTELLIGENCE_EXAMPLES),
  {
    title: ACROSS_CONFIG.focusTitle,
    summary: ACROSS_CONFIG.focusSub,
    steps: ACROSS_CONFIG.steps,
  },
];

const ALL_STEP_ITEMS = ALL_INSPECTOR_STATES.flatMap((s) => s.steps);

export default function ContinuityTriadSection() {
  const [currentMode, setCurrentMode] = useState<LensMode>("within");
  const [currentActor, setCurrentActor] = useState<ActorId>("employer");
  const [currentStep, setCurrentStep] = useState<number>(0);

  const handleSelectMode = (mode: LensMode) => {
    setCurrentMode(mode);
    setCurrentStep(0);
  };

  const handleSelectActor = (actor: ActorId) => {
    if (currentMode !== "within" && currentMode !== "intelligence") {
      setCurrentMode("within");
      setCurrentActor(actor);
      setCurrentStep(0);
      return;
    }
    if (actor === currentActor) {
      return;
    }
    setCurrentActor(actor);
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
      className="w-full overflow-x-clip bg-[#F2F8FF] py-[18px] sm:py-[20px] min-[1400px]:py-[clamp(36px,6vw,76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[clamp(16px,5vw,64px)]">
          {/* Centered Section Header */}
          <Reveal className="mx-auto mb-3 max-w-[1220px] text-center min-[1400px]:mb-[clamp(24px,4vw,40px)]">
            <span className="mb-1.5 inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#0668E1] min-[1400px]:mb-md min-[1400px]:px-md min-[1400px]:py-1 min-[1400px]:text-xl">
              HOW ALIGNMENT PRESERVES CONTINUITY
            </span>
            <h2
              id="continuity-triad-title"
              className="text-[22px] font-extrabold leading-tight tracking-tight text-[#1B1C17] sm:text-[26px] min-[1400px]:text-h2"
            >
              Begins Within. Continues Across. Actively Sustained.
            </h2>
            <p className="mx-auto mt-1.5 max-w-[740px] text-[13.5px] font-medium leading-snug text-[#1B1C17] min-[1400px]:mt-3 min-[1400px]:text-base min-[1400px]:leading-relaxed">
              Alignment is the structural condition that enables behavioural
              continuity to remain coherent through change.
            </p>
          </Reveal>

          {/* Two-Column HTML Section 2 Layout */}
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[40fr_60fr] min-[1400px]:gap-lg">
            {/* Left Column: 3 Static Pillar Cards (Click selects mode, no animation) */}
            <div className="min-w-0">
              <div
                role="tablist"
                aria-label="Alignment Pillars"
                className="flex w-full min-w-0 flex-col gap-3 min-[1400px]:gap-md"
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
                      className={`relative flex w-full cursor-pointer flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-3 text-left min-[1400px]:p-md ${isActive ? "shadow-web-medium" : "shadow-web-mini"
                        }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-[4px] ${isActive ? modeStyle.accentBar : "bg-transparent"
                          }`}
                      />
                      <h3 className="mb-1 text-[16px] font-bold tracking-tight text-[#0668E1] min-[1400px]:mb-1.5 min-[1400px]:text-h5">
                        {card.title}
                      </h3>
                      <p className="mb-1 text-[13.5px] font-bold text-[#1B1C17] min-[1400px]:mb-2 min-[1400px]:text-base">
                        {card.subhead}
                      </p>
                      <p className="text-[12.5px] font-medium leading-snug text-[#525252] min-[1400px]:text-xl min-[1400px]:leading-relaxed">
                        {card.copy}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Dark Cobalt + #00FFC8 Glow Interactive Triad Panel */}
            <Reveal delay={0.14} className="min-w-0">
              <div
                aria-live="polite"
                className="relative w-full min-w-0 overflow-hidden rounded-md border border-[#0046C7]/45 p-3 text-white shadow-web-medium min-[1400px]:p-md"
                style={{
                  background:
                    "radial-gradient(49% 52.4% at 50% 41.04%, #0074FF 0%, #000689 100%)",
                }}
              >
                <div className="relative z-10">
                  {/* White Segmented Mode Toggle Bar */}
                  <div className="mb-1.5 min-[1400px]:mb-xs">
                    <div
                      role="tablist"
                      aria-label="Triangle Lens Mode"
                      className="grid w-full grid-cols-1 gap-1 rounded-md bg-white p-1 shadow-web-mini sm:grid-cols-3 min-[1400px]:gap-xs min-[1400px]:p-xs"
                    >
                      {PILLAR_CARDS.map((card) => {
                        const isActive = currentMode === card.mode;
                        return (
                          <button
                            key={card.mode}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleSelectMode(card.mode)}
                            className={`cursor-pointer rounded-sm px-2 py-1 text-center text-[12px] font-bold transition-all duration-200 min-[1400px]:px-sm min-[1400px]:py-xs min-[1400px]:text-lg min-[1600px]:text-xl ${isActive
                              ? "bg-[#0668E1] text-white shadow-xs"
                              : "bg-transparent text-[#1B1C17] hover:bg-[#F2F8FF] hover:text-[#0668E1]"
                              }`}
                          >
                            {card.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Drift Signal Pill (Intelligence Mode) */}
                  <div className="flex min-h-[18px] justify-center min-[1400px]:min-h-[24px]">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-full border border-[#00FFC8]/65 bg-[#00165A]/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00FFC8] transition-all duration-300 min-[1400px]:gap-2 min-[1400px]:px-3 min-[1400px]:text-sm ${currentMode === "intelligence"
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                        }`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[#00FFC8] animate-pulse min-[1400px]:size-2"
                      />
                      <span>Drift Signal Monitoring · Active Adaptation</span>
                    </div>
                  </div>

                  {/* SVG + Rectangular Actor Vertices Triangle Canvas */}
                  <div className="relative mx-auto my-1 aspect-[600/470] w-full max-w-[420px] sm:aspect-[600/420] min-[1400px]:my-xs min-[1400px]:max-w-[560px]">
                    <svg
                      viewBox="0 0 600 420"
                      aria-hidden="true"
                      className="absolute inset-0 size-full overflow-visible"
                    >
                      {/* Outer Triangle: 3px dashed #00FFC8 when Across/Intelligence, 1px #0072FF in Within */}
                      <path
                        d="M300 62 L102 352 L498 352 Z"
                        fill="none"
                        stroke={showFlowEdges ? "#00FFC8" : "#0072FF"}
                        strokeWidth={showFlowEdges ? 3 : 1}
                        opacity={showFlowEdges ? 0.96 : 0.75}
                        strokeDasharray={showFlowEdges ? "10 8" : undefined}
                        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showFlowEdges ? "animate-triad-flow" : ""
                          }`}
                      />

                      {/* Inside Spokes: 1px #0072FF idle, 3px #01FFC8 dashed on active Within actor, 2px #0072FF dashed on active Intelligence actor */}
                      {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                        const isSelected = actor.id === currentActor;
                        const isActiveWithinSpoke =
                          currentMode === "within" && isSelected;
                        const isActiveSpoke =
                          isActiveWithinSpoke ||
                          (currentMode === "intelligence" && isSelected);

                        return (
                          <line
                            key={actor.id}
                            x1={300}
                            y1={240}
                            x2={actor.spokeX1}
                            y2={actor.spokeY1}
                            stroke={isActiveWithinSpoke ? "#01FFC8" : "#0072FF"}
                            strokeWidth={
                              isActiveWithinSpoke ? 3 : isActiveSpoke ? 2 : 1
                            }
                            strokeDasharray={
                              isActiveSpoke ? "6 6" : undefined
                            }
                            opacity={
                              isActiveSpoke
                                ? 1
                                : currentMode === "within" ||
                                  currentMode === "intelligence"
                                  ? 0.55
                                  : 0.75
                            }
                            className={`transition-all duration-500 ease-out ${isActiveSpoke ? "animate-triad-flow" : ""
                              }`}
                          />
                        );
                      })}
                    </svg>

                    {/* Interactive Rectangular Actor Nodes */}
                    {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                      const isSelected = actor.id === currentActor;
                      const isHighlighted =
                        (currentMode === "within" ||
                          currentMode === "intelligence") &&
                        isSelected;
                      const isIntelligenceIdle =
                        currentMode === "intelligence" && !isSelected;
                      const isAcross = currentMode === "across";

                      return (
                        <div
                          key={actor.id}
                          className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 ${actor.vertexPosition}`}
                        >
                          <div
                            className="relative rounded-md p-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-[1400px]:p-2"

                          >
                            {(isHighlighted || isIntelligenceIdle) && (
                              <svg
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 size-full overflow-visible"
                              >
                                <rect
                                  x={0}
                                  y={0}
                                  width="100%"
                                  height="100%"
                                  rx={10}
                                  ry={10}
                                  fill="none"
                                  stroke={isHighlighted ? "#00FFC8" : "#0072FF"}
                                  strokeWidth={1.5}
                                  strokeDasharray="6 6"
                                  className={
                                    isHighlighted
                                      ? "animate-triad-flow"
                                      : undefined
                                  }
                                  style={{
                                    rx: "var(--radius-md)",
                                    ry: "var(--radius-md)",
                                  }}
                                />
                              </svg>
                            )}
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleSelectActor(actor.id)}
                              className={`flex w-[clamp(74px,23vw,98px)] cursor-pointer items-center gap-1 rounded-sm border px-1.5 py-1 text-left text-[#1B1C17] shadow-web-mini sm:w-[154px] sm:gap-1.5 sm:px-2 sm:py-1 min-[1400px]:w-[clamp(158px,13.5vw,184px)] min-[1400px]:gap-2 min-[1400px]:px-2.5 min-[1400px]:py-1.5 ${isIntelligenceIdle
                                ? "border-[#FFFFFF33] bg-[#FFFFFFCC] backdrop-blur-[4px]"
                                : "border-[#00FFC8] bg-white"
                                }`}
                              style={{
                                boxShadow: isHighlighted
                                  ? "0px 0px 100px 10px #00FFC899"
                                  : isAcross
                                    ? "0px 0px 40px 5px #00FFC866"
                                    : undefined,
                              }}
                            >
                              <span className="flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] sm:size-7 min-[1400px]:size-9">
                                <ActorChipIcon actor={actor.id} />
                              </span>
                              <span className="min-w-0">
                                <strong className="block truncate text-xs font-bold leading-tight text-[#0668E1] sm:text-[12px] min-[1400px]:text-base">
                                  {actor.name}
                                </strong>
                                <small className="hidden truncate font-medium text-[#525252] sm:block sm:text-[9px] min-[1400px]:whitespace-nowrap min-[1400px]:text-sm">
                                  {actor.subtitle}
                                </small>
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Pure White Center Circle with #00FFC866 Cyan Glow */}
                    <div
                      className="absolute left-1/2 top-[57%] z-10 flex size-[clamp(72px,18vw,96px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-white bg-white p-1.5 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:size-[100px] sm:p-2 min-[1400px]:size-[clamp(108px,14vw,148px)] min-[1400px]:p-3"
                      style={{
                        boxShadow:
                          currentMode === "within"
                            ? "0px 0px 40px 20px #00FFC866"
                            : "0px 0px 40px 5px #00FFC866",
                      }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentMode}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                          className="flex flex-col items-center"
                        >
                          <span className="text-4xs font-bold uppercase tracking-wider text-[#1B1C17] sm:text-[9.5px] min-[1400px]:text-sm">
                            {hubMeta.top}
                          </span>
                          <strong className="mt-0.5 text-sm font-extrabold leading-tight text-[#0668E1] sm:text-[13.5px] min-[1400px]:text-h6">
                            {hubMeta.main}
                          </strong>
                          <em className="mt-0.5 text-5xs font-medium not-italic leading-tight text-[#525252] sm:text-[9px] min-[1400px]:text-xs">
                            {hubMeta.sub}
                          </em>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Crisp White Inspector Card Directly Below Triangle */}
                  <div className="rounded-md border border-[#DEEDFF] bg-white p-2.5 text-[#1B1C17] shadow-web-medium min-[1400px]:p-md">
                    <div className="grid">
                      {/* Invisible full-height sizer so switching actors/modes keeps card height locked */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                      >
                        <div className="mb-1.5 grid border-b border-transparent pb-1 min-[1400px]:mb-sm min-[1400px]:pb-xs">
                          {ALL_INSPECTOR_STATES.map((state) => (
                            <div
                              key={`sizer-${state.title}-${state.summary}`}
                              className="col-start-1 row-start-1 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center min-[1400px]:gap-xs"
                            >
                              <div className="inline-flex items-center gap-xs text-[12px] font-extrabold uppercase tracking-wider sm:text-[12.5px] min-[1400px]:text-xl">
                                <span>{state.title}</span>
                              </div>
                              <span className="text-[11.5px] font-medium sm:text-right sm:text-[12px] min-[1400px]:text-lg min-[1600px]:text-xl">
                                {state.summary}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mb-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3 min-[1400px]:mb-sm min-[1400px]:gap-xs">
                          {[0, 1, 2].map((index) => (
                            <div
                              key={`sizer-step-${index}`}
                              className="rounded-sm border border-transparent px-2 py-1 min-[1400px]:px-sm min-[1400px]:py-xs"
                            >
                              <div className="mb-0.5 text-[11.5px] font-bold min-[1400px]:text-lg">
                                <span>{index + 1}</span>
                              </div>
                              <span className="grid">
                                {ALL_INSPECTOR_STATES.map((state) => (
                                  <strong
                                    key={`sizer-${state.title}-step-${index}`}
                                    className="col-start-1 row-start-1 block text-[12px] font-bold leading-snug min-[1400px]:text-lg min-[1600px]:text-xl"
                                  >
                                    {state.steps[index]?.title}
                                  </strong>
                                ))}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="grid">
                          {ALL_STEP_ITEMS.map((item, idx) => (
                            <div
                              key={`sizer-${item.title}-${idx}`}
                              className="col-start-1 row-start-1 text-[12px] leading-snug min-[1400px]:text-lg min-[1400px]:leading-relaxed min-[1600px]:text-xl"
                            >
                              <strong>{item.title}:</strong> {item.question}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Animated Inspector Content (hides & shows on actor/mode switch) */}
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={
                            currentMode === "across"
                              ? "across"
                              : `${currentMode}-${currentActor}`
                          }
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                          className="col-start-1 row-start-1"
                        >
                          <div className="mb-1.5 flex flex-col items-start justify-between gap-1 border-b border-[#DEEDFF] pb-1 sm:flex-row sm:items-center min-[1400px]:mb-sm min-[1400px]:gap-xs min-[1400px]:pb-xs">
                            <div className="inline-flex items-center gap-xs text-[12px] font-extrabold uppercase tracking-wider text-[#0668E1] sm:text-[12.5px] min-[1400px]:text-xl">
                              <span>{inspector.title}</span>
                            </div>
                            <span className="text-[11.5px] font-medium text-[#525252] sm:text-right sm:text-[12px] min-[1400px]:text-lg min-[1600px]:text-xl">
                              {inspector.summary}
                            </span>
                          </div>

                          <div
                            role="group"
                            aria-label="Alignment progression steps"
                            className="mb-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3 min-[1400px]:mb-sm min-[1400px]:gap-xs"
                          >
                            {inspector.steps.map((step, index) => {
                              const isActiveStep = currentStep === index;
                              return (
                                <button
                                  key={step.title}
                                  type="button"
                                  aria-pressed={isActiveStep}
                                  onClick={() => setCurrentStep(index)}
                                  className={`relative cursor-pointer overflow-hidden rounded-sm border border-[#DEEDFF] px-2 py-1 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-[1400px]:px-sm min-[1400px]:py-xs ${isActiveStep
                                    ? "bg-[#EEF6FF]/70 text-[#0668E1] shadow-web-mini"
                                    : "bg-[#F8FBFF] text-[#1B1C17] hover:border-[#B2D0F6] hover:bg-white"
                                    }`}
                                >
                                  <div
                                    className={`mb-0.5 text-[11.5px] font-bold min-[1400px]:text-lg ${isActiveStep ? "text-[#0668E1]" : "text-[#1B1C17]"
                                      }`}
                                  >
                                    <span>{index + 1}</span>
                                  </div>
                                  <span className="grid">
                                    {ALL_INSPECTOR_STATES.map((state) => (
                                      <strong
                                        key={`${state.title}-step-${index}`}
                                        aria-hidden="true"
                                        className="pointer-events-none invisible col-start-1 row-start-1 block select-none text-[12px] font-bold leading-snug min-[1400px]:text-lg min-[1600px]:text-xl"
                                      >
                                        {state.steps[index]?.title}
                                      </strong>
                                    ))}
                                    <strong
                                      className={`col-start-1 row-start-1 block text-[12px] font-bold leading-snug min-[1400px]:text-lg min-[1600px]:text-xl ${isActiveStep ? "text-[#0668E1]" : "text-[#1B1C17]"
                                        }`}
                                    >
                                      {step.title}
                                    </strong>
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="grid">
                            {ALL_STEP_ITEMS.map((item, idx) => (
                              <div
                                key={`${item.title}-${idx}`}
                                aria-hidden="true"
                                className="pointer-events-none invisible col-start-1 row-start-1 select-none text-[12px] leading-snug min-[1400px]:text-lg min-[1400px]:leading-relaxed min-[1600px]:text-xl"
                              >
                                <strong>{item.title}:</strong> {item.question}
                              </div>
                            ))}
                            <AnimatePresence mode="wait" initial={false}>
                              <motion.div
                                key={`${currentMode}-${currentActor}-${currentStep}`}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                                className="col-start-1 row-start-1 text-[12px] leading-snug text-[#303030] min-[1400px]:text-lg min-[1400px]:leading-relaxed min-[1600px]:text-xl"
                              >
                                <strong className="text-[#1B1C17]">
                                  {activeStep.title}:
                                </strong>{" "}
                                {activeStep.question}
                              </motion.div>
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Subtle Guidance Line on Dark Cobalt Base */}
                  <div className="mt-1.5 grid min-[1400px]:mt-sm">
                    {HUB_HINTS.map((hintText) => (
                      <p
                        key={hintText}
                        aria-hidden="true"
                        className="pointer-events-none invisible col-start-1 row-start-1 select-none text-[11.5px] font-medium sm:text-[12px] min-[1400px]:text-lg min-[1600px]:text-xl"
                      >
                        {hintText}
                      </p>
                    ))}
                    <p className="col-start-1 row-start-1 text-[11.5px] font-medium text-[#DEEDFF] sm:text-[12px] min-[1400px]:text-lg min-[1600px]:text-xl">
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
