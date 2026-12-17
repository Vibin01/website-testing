"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type LensMode = "within" | "across" | "intelligence";
type ActorId = "employer" | "recruiter" | "candidate";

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
  title: string;
  subhead: string;
  copy: string;
}[] = [
    {
      mode: "within",
      title: "Alignment Within",
      subhead: "Head, Heart, Hand. In Harmony.",
      copy: "Understanding, intention, and action remain coherent as conditions change.",
    },
    {
      mode: "across",
      title: "Alignment Across",
      subhead: "Employers. Recruiters. Candidates. In Sync.",
      copy: "Expectations, priorities, and actions stay coordinated across candidates, recruiters, and employers.",
    },
    {
      mode: "intelligence",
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
    vertexPosition: "left-[50%] top-[16.92%]",
    ringCx: 300,
    ringCy: 88,
    spokeX1: 300,
    spokeY1: 88,
    withinSteps: [
      {
        title: "Understanding",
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
    vertexPosition: "left-[18%] top-[83.08%]",
    ringCx: 108,
    ringCy: 432,
    spokeX1: 108,
    spokeY1: 432,
    withinSteps: [
      {
        title: "Understanding",
        question:
          "Does the recruitment team accurately understand both employer priorities and candidate motivations?",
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
    vertexPosition: "left-[82%] top-[83.08%]",
    ringCx: 492,
    ringCy: 432,
    spokeX1: 492,
    spokeY1: 432,
    withinSteps: [
      {
        title: "Understanding",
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
  hint: "Shows shared alignment across Employer, Recruiter, and Candidate.",
  steps: [
    {
      title: "Expectations",
      question:
        "Are Employer, Recruiter, and Candidate aligned on role realities, timelines, and mutual commitments?",
    },
    {
      title: "Priorities",
      question:
        "Do all three participants recognize what matters most to one another without hidden assumptions?",
    },
    {
      title: "Actions",
      question:
        "Are decisions, updates, and next steps coordinated toward a durable, shared hiring outcome?",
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
          "Make the decision status visible and communicate the available feedback and next step.",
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
          "Show the intervention window so the recruiter can follow up while there is still time to adjust the schedule.",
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
          "Show target progress and roles needing attention so priorities or recruiter follow-up can be adjusted.",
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

function getModeDetails(mode: LensMode, actor: ActorId) {
  if (mode === "within") {
    return {
      hub: {
        top: "Within",
        main: "Coherence",
        sub: "Inside each actor",
        hint: "Select Employer, Recruiter, or Candidate in the triangle to inspect internal coherence.",
      },
      inspector: {
        title: `${ACTORS[actor].name} Focus`,
        summary: ACTORS[actor].summary,
        steps: ACTORS[actor].withinSteps,
      },
    };
  }

  if (mode === "intelligence") {
    return {
      hub: {
        top: "Intelligence",
        main: "Continuity",
        sub: "Early drift detection",
        hint: "Click Employer, Recruiter, or Candidate in the triangle to switch scenarios.",
      },
      inspector: INTELLIGENCE_EXAMPLES[actor],
    };
  }

  return {
    hub: {
      top: ACROSS_CONFIG.hubTop,
      main: ACROSS_CONFIG.hubMain,
      sub: ACROSS_CONFIG.hubSub,
      hint: ACROSS_CONFIG.hint,
    },
    inspector: {
      title: ACROSS_CONFIG.focusTitle,
      summary: ACROSS_CONFIG.focusSub,
      steps: ACROSS_CONFIG.steps,
    },
  };
}

export default function ContinuityTriadSection() {
  const [currentMode, setCurrentMode] = useState<LensMode>("within");
  const [openPillar, setOpenPillar] = useState<LensMode | null>(null);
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
    setOpenPillar((prev) => (prev === mode ? null : mode));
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

  const { hub: hubMeta } = getModeDetails(currentMode, currentActor);

  return (
    <section
      id="continuity-triad-section"
      aria-labelledby="continuity-triad-title"
      className="w-full overflow-x-clip bg-[#F2F8FF] py-[clamp(36px,6vw,76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[clamp(16px,5vw,64px)]">
          {/* Header + Centered Alignment Definition */}
          <div className="mx-auto mb-[clamp(24px,4vw,40px)] max-w-[820px] text-center">
            <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
              HOW ALIGNMENT PRESERVES CONTINUITY
            </span>
            <h2
              id="continuity-triad-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Begins Within. Continues Across. Actively Sustained.
            </h2>

            <div className="mx-auto mt-[clamp(16px,2.5vw,26px)] max-w-[760px] rounded-md border border-[#DEEDFF] bg-white px-[clamp(16px,3vw,28px)] py-[clamp(14px,2vw,20px)] text-center shadow-web-mini">
              <span className="mb-1.5 inline-block rounded-full bg-[#0668E1] px-3 py-0.5 text-sm font-bold uppercase tracking-wider text-white">
                The Alignment Definition
              </span>
              <p className="text-base font-semibold leading-snug text-[#1B1C17]">
                Alignment is the structural condition that enables behavioural
                continuity to remain coherent through change.
              </p>
            </div>
          </div>

          {/* Two-Column Interactive Layout */}
          <div className="grid grid-cols-1 items-stretch gap-md lg:grid-cols-[0.92fr_1.18fr]">
            {/* Left Column: 3 Collapsible Pillar Cards with Embedded Inspector */}
            <div
              role="tablist"
              aria-label="Alignment Pillars"
              className="flex h-full min-w-0 flex-col justify-center gap-sm"
            >
              {PILLAR_CARDS.map((card) => {
                const isActive = currentMode === card.mode;
                const isOpen = openPillar === card.mode;
                const { hub: cardHub, inspector: cardInspector } =
                  getModeDetails(card.mode, currentActor);
                const cardActiveStep =
                  cardInspector.steps[currentStep] || cardInspector.steps[0];

                return (
                  <div
                    key={card.mode}
                    className={`relative flex w-full flex-col overflow-hidden rounded-md border text-left transition-all duration-200 ${isActive
                      ? "border-transparent bg-[linear-gradient(135deg,#FFFFFF_0%,#EEF6FF_100%)] shadow-web-medium"
                      : "border-[#DEEDFF] bg-white shadow-web-mini hover:-translate-y-0.5 hover:border-[#B2D0F6] hover:shadow-web-small"
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[5px] transition-colors duration-200 ${isActive ? "bg-[#0668E1]" : "bg-transparent"
                        }`}
                    />
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-expanded={isOpen}
                      onClick={() => handleSelectMode(card.mode)}
                      className="w-full cursor-pointer px-[clamp(14px,1.8vw,22px)] py-[clamp(14px,1.8vw,22px)] text-left"
                    >
                      <h3 className="text-h5 font-bold tracking-tight text-[#1B1C17]">
                        {card.title}
                      </h3>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            height: 0,
                            y: -8,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                            y: -8,
                          }}
                          transition={{
                            height: {
                              duration: 0.4,
                              ease: "easeInOut",
                            },
                            opacity: {
                              duration: 0.3,
                              ease: "easeInOut",
                            },
                            y: {
                              duration: 0.3,
                              ease: "easeOut",
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-[clamp(14px,1.8vw,22px)] pb-[clamp(14px,1.8vw,22px)]">
                            <motion.p
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                              className="mb-1.5 text-base font-bold text-[#0668E1]"
                            >
                              {card.subhead}
                            </motion.p>
                            <motion.p
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: 0.05,
                                ease: "easeOut",
                              }}
                              className="text-xl font-medium leading-relaxed text-[#525252]"
                            >
                              {card.copy}
                            </motion.p>

                            {/* Embedded Inspector inside Card */}
                            <div className="mt-3 rounded-md border border-[#DEEDFF] bg-white/95 p-[clamp(10px,1.5vw,16px)] shadow-web-mini">
                              <div className="mb-2 flex flex-col items-start justify-between gap-1 border-b border-[#DEEDFF] pb-2">
                                <div className="inline-flex items-center text-xl font-bold text-[#1B1C17]">
                                  <span>{cardInspector.title}</span>
                                </div>
                                <span className="text-lg font-medium text-[#525252]">
                                  {cardInspector.summary}
                                </span>
                              </div>

                              <div
                                role="group"
                                aria-label="Alignment progression steps"
                                className="mb-2 grid grid-cols-1 gap-2 sm:grid-cols-3"
                              >
                                {cardInspector.steps.map((step, index) => {
                                  const isActiveStep = currentStep === index;
                                  return (
                                    <button
                                      key={step.title}
                                      type="button"
                                      aria-pressed={isActiveStep}
                                      onClick={() => setCurrentStep(index)}
                                      className={`relative cursor-pointer overflow-hidden rounded-md border px-3 py-2 text-left transition-all duration-200 ${isActiveStep
                                        ? "border-[#B2D0F6] bg-[#EEF6FF] text-[#1B1C17] shadow-web-mini"
                                        : "border-[#DEEDFF] bg-[#F2F8FF]/70 text-[#525252] hover:border-[#B2D0F6] hover:bg-[#F2F8FF]"
                                        }`}
                                    >
                                      {/* Slowly moving left-to-right top edge progress indicator */}
                                      {isActiveStep && (
                                        <span
                                          key={`${currentMode}-${currentActor}-${currentStep}`}
                                          aria-hidden="true"
                                          className="animate-step-progress absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#0075FF_0%,#0668E1_100%)]"
                                        />
                                      )}
                                      <div className="mb-0.5 flex items-center justify-between text-md font-bold text-[#0668E1]">
                                        <span>0{index + 1}</span>
                                        {index < 2 && <span aria-hidden="true">→</span>}
                                      </div>
                                      <strong className="block text-lg font-bold leading-snug text-[#1B1C17]">
                                        {step.title}
                                      </strong>
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="min-h-[42px] text-xl leading-relaxed text-[#303030]">
                                <strong className="text-[#1B1C17]">
                                  {cardActiveStep.title}:
                                </strong>{" "}
                                {cardActiveStep.question}
                              </div>

                              <p className="mt-1.5 text-lg font-medium text-[#0668E1]">
                                {cardHub.hint}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Interactive Triangle Alignment Lens (Larger Canvas) */}
            <div
              aria-live="polite"
              className="relative flex h-full min-w-0 flex-col items-center justify-center rounded-lg border border-[#B2D0F6] bg-white p-[clamp(10px,1.5vw,18px)] text-[#1B1C17] shadow-web-medium"
            >
              <div className="relative z-10 w-full">
                {/* SVG + Actor Vertices Triangle Canvas (Exact 600:520 ratio for centered rings) */}
                <div className="relative mx-auto aspect-[600/520] w-full max-w-[760px]">
                  <svg
                    viewBox="0 0 600 520"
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
                        <stop offset="0%" stopColor="#0075FF" />
                        <stop offset="50%" stopColor="#0668E1" />
                        <stop offset="100%" stopColor="#004BA6" />
                      </linearGradient>
                    </defs>

                    {/* Outer Triad Connecting Employer, Recruiter, Candidate */}
                    <path
                      d="M300 88 L108 432 L492 432 Z"
                      fill="none"
                      stroke={showFlowEdges ? "#0668E1" : "url(#triadBaseGrad)"}
                      strokeWidth={2}
                      opacity={showFlowEdges ? 1 : 0.38}
                      strokeDasharray={showFlowEdges ? "6 3" : undefined}
                      className={`transition-all duration-300 ${showFlowEdges ? "animate-triad-flow" : ""
                        }`}
                    />

                    {/* Spokes + Orbit Rings */}
                    {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                      const isSelected = actor.id === currentActor;
                      const isRoleHighlighted =
                        (currentMode === "within" ||
                          currentMode === "intelligence") &&
                        isSelected;
                      const showRing =
                        (currentMode === "within" && isSelected) ||
                        showFlowEdges;
                      const spokeOpacity =
                        currentMode === "within" && isSelected
                          ? 0.72
                          : isRoleHighlighted
                            ? 0.95
                            : showFlowEdges
                              ? 0.9
                              : 0.35;

                      return (
                        <g key={actor.id}>
                          <line
                            x1={actor.spokeX1}
                            y1={actor.spokeY1}
                            x2={300}
                            y2={275}
                            stroke={
                              isRoleHighlighted
                                ? "#74ADF4"
                                : showFlowEdges
                                  ? "#BDD8FA"
                                  : "#B2D0F6"
                            }
                            strokeWidth="2"
                            strokeDasharray="6 3"
                            opacity={spokeOpacity}
                            style={
                              isRoleHighlighted
                                ? {
                                  filter:
                                    "drop-shadow(0 0 3px rgba(0, 117, 255, 0.34))",
                                }
                                : undefined
                            }
                            className={`transition-opacity duration-300 ${showFlowEdges || isRoleHighlighted
                              ? "animate-triad-flow"
                              : ""
                              }`}
                          />
                          <g transform={`translate(${actor.ringCx}, ${actor.ringCy})`}>
                            <circle
                              cx={0}
                              cy={0}
                              r="60"
                              fill="none"
                              stroke={isRoleHighlighted ? "#2F82ED" : "#80B4F4"}
                              strokeWidth="2"
                              strokeDasharray="6 3"
                              opacity={
                                showRing ? (isRoleHighlighted ? 0.98 : 0.92) : 0
                              }
                              style={
                                isRoleHighlighted
                                  ? {
                                    filter:
                                      "drop-shadow(0 0 5px rgba(0, 117, 255, 0.42)) drop-shadow(0 0 2px rgba(6, 104, 225, 0.32))",
                                  }
                                  : undefined
                              }
                              className="transition-opacity duration-300 motion-reduce:animate-none animate-triad-flow"
                            />
                          </g>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Interactive Actor Vertices */}
                  {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                    const isSelected = actor.id === currentActor;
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
                          className={`flex min-h-[50px] w-[clamp(116px,31vw,134px)] cursor-pointer items-center gap-1.5 rounded-md border px-2 py-2 text-left transition-all duration-200 hover:scale-105 sm:min-h-[clamp(66px,5.6vw,76px)] sm:w-[clamp(180px,15.8vw,216px)] sm:gap-2 sm:px-3 sm:py-3 ${isBrandActive
                            ? "border-[#0668E1] bg-[linear-gradient(203.87deg,#0075FF_15.37%,#004BA6_84.69%)] text-white ring-1 ring-[#0075FF]/25 shadow-[0_0_16px_rgba(0,117,255,0.34),0_10px_28px_rgba(6,104,225,0.32)]"
                            : "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini hover:border-[#0668E1]"
                            } ${isDimmed ? "opacity-85 hover:opacity-100" : "opacity-100"}`}
                        >
                          <span
                            className={`flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-sm border transition-colors sm:size-10 ${isBrandActive
                              ? "border-white/80 bg-white"
                              : "border-[#DEEDFF] bg-[#F2F8FF]"
                              }`}
                          >
                            <ActorChipIcon actor={actor.id} />
                          </span>
                          <span>
                            <strong
                              className={`block text-lg font-bold leading-tight sm:text-xl ${isBrandActive ? "text-white" : "text-[#1B1C17]"
                                }`}
                            >
                              {actor.name}
                            </strong>
                            <small
                              className={`hidden whitespace-nowrap text-xs font-medium sm:block ${isBrandActive
                                ? "text-[#DEEDFF]"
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
                  <div className="animate-circle-glow absolute left-1/2 top-[52.88%] z-10 flex size-[clamp(78px,14.5vw,160px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-[linear-gradient(193.87deg,#0075FF_25.37%,#004BA6_81.69%)] p-2 text-center ring-2 ring-[#B2D0F6] transition-all duration-300 sm:p-3">
                    <span
                      aria-hidden="true"
                      className="animate-circle-blink pointer-events-none absolute -inset-3 -z-20 rounded-full bg-[#0668E1]/[0.01] blur-lg"
                    />
                    <span
                      aria-hidden="true"
                      className="animate-circle-grow pointer-events-none absolute -inset-1 -z-10 rounded-full border border-[#0668E1]/25 bg-[#0668E1]/[0.01]"
                    />
                    <span
                      aria-hidden="true"
                      className="animate-circle-grow-delay pointer-events-none absolute -inset-1 -z-10 rounded-full border border-[#0668E1]/15 bg-[#0668E1]/[0.01]"
                    />
                    <span className="text-3xs font-bold uppercase tracking-wider text-[#DEEDFF]">
                      {hubMeta.top}
                    </span>
                    <strong className="mt-0.5 text-lg font-extrabold leading-tight text-white">
                      {hubMeta.main}
                    </strong>
                    <em className="mt-1 text-5xs font-medium not-italic leading-tight text-[#EEF6FF]">
                      {hubMeta.sub}
                    </em>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
