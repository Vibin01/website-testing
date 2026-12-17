"use client";

import { useEffect, useState } from "react";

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
      copy: "Understanding, intention, and action remain coherent as conditions change.",
    },
    {
      mode: "across",
      badge: "Alignment Across",
      title: "Alignment Across",
      subhead: "Employers. Recruiters. Candidates. In Sync.",
      copy: "Expectations, priorities, and actions stay coordinated across candidates, recruiters, and employers.",
    },
    {
      mode: "intelligence",
      badge: "Alignment Intelligence",
      title: "Alignment Intelligence",
      subhead: "Alignment Within. Alignment Across. Actively Sustained.",
      copy: "Recognizes shifts in alignment, evaluates coherence, and enables timely adaptation before continuity breaks.",
    },
  ];

const MODE_OPTIONS: { mode: LensMode; label: string }[] = [
  { mode: "within", label: "Alignment Within" },
  { mode: "across", label: "Alignment Across" },
  { mode: "intelligence", label: "Alignment Intelligence" },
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
          {/* Header */}
          <div className="mx-auto mb-[clamp(24px,4vw,44px)] max-w-[820px] text-center">
            <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
              HOW ALIGNMENT PRESERVES CONTINUITY
            </span>
            <h2
              id="continuity-triad-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Begins Within. Continues Across. Actively Sustained.
            </h2>
          </div>

          {/* Two-Column Interactive Layout */}
          <div className="grid grid-cols-1 items-stretch gap-md lg:grid-cols-[0.95fr_1.1fr]">
            {/* Left Column: Definition Callout + 3 Pillar Cards */}
            <div
              role="tablist"
              aria-label="Alignment Pillars"
              className="flex h-full min-w-0 flex-col gap-md"
            >
              <div className="relative overflow-hidden rounded-lg border border-transparent bg-[#F2F8FF] py-lg pl-[calc(var(--spacing-md)+4px)] pr-md text-left text-[#1B1C17] shadow-web-mini">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[5px] bg-[#0668E1]"
                />
                <span className="mb-2 inline-block rounded-full bg-[#0668E1] px-3 py-0.5 text-sm font-bold uppercase tracking-wider text-white">
                  The Alignment Definition
                </span>
                <p className="text-base font-semibold leading-snug text-[#1B1C17]">
                  Alignment is the structural condition that enables behavioural
                  continuity to remain coherent through change.
                </p>
              </div>

              {PILLAR_CARDS.map((card) => {
                const isActive = currentMode === card.mode;

                return (
                  <button
                    key={card.mode}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectMode(card.mode)}
                    className={`relative flex flex-1 w-full cursor-pointer flex-col justify-center overflow-hidden rounded-lg border p-[clamp(14px,1.8vw,20px)] text-left transition-all duration-200 ${isActive
                      ? "border-transparent bg-[linear-gradient(135deg,#FFFFFF_0%,#EEF6FF_100%)] shadow-web-medium"
                      : "border-[#DEEDFF] bg-white shadow-web-mini hover:-translate-y-0.5 hover:border-[#B2D0F6] hover:shadow-web-small"
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[5px] transition-colors duration-200 ${isActive ? "bg-[#0668E1]" : "bg-transparent"
                        }`}
                    />
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 text-sm font-bold uppercase tracking-wider transition-colors ${isActive
                          ? "bg-[#0668E1] text-white"
                          : "bg-[#EEF6FF] text-[#0668E1]"
                          }`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="mb-1 text-h5 font-bold tracking-tight text-[#1B1C17]">
                      {card.title}
                    </h3>
                    <p className="mb-1 text-base font-bold text-[#0668E1]">
                      {card.subhead}
                    </p>
                    <p className="text-xl font-medium leading-relaxed text-[#525252]">
                      {card.copy}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Interactive Triangle Alignment Lens (Project Brand Colors) */}
            <div
              aria-live="polite"
              className="relative flex h-full min-w-0 flex-col rounded-xl border border-[#B2D0F6] bg-white p-[clamp(14px,2vw,22px)] text-[#1B1C17] shadow-web-medium"
            >
              <div className="relative z-10 flex flex-1 flex-col justify-between">
                {/* Segmented Mode Toggle */}
                <div className="mb-2 flex justify-center">
                  <div
                    role="tablist"
                    aria-label="Triangle Lens Mode"
                    className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-[#DEEDFF] bg-[#F2F8FF] p-1"
                  >
                    {MODE_OPTIONS.map((opt) => {
                      const isActive = currentMode === opt.mode;
                      return (
                        <button
                          key={opt.mode}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleSelectMode(opt.mode)}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-lg font-semibold transition-all duration-200 ${isActive
                            ? "bg-[linear-gradient(203.87deg,#0075FF_15.37%,#004BA6_84.69%)] text-white shadow-web-mini"
                            : "text-[#525252] hover:text-[#0668E1]"
                            }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Drift Signal Pill (Visible in Intelligence Mode) */}
                <div className="my-3 flex min-h-[30px] justify-center sm:my-4">
                  <div
                    className={`inline-flex items-center justify-center rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-[#0668E1] transition-all duration-300 ${currentMode === "intelligence"
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                      }`}
                  >
                    <span>Drift Signal Monitoring · Active Adaptation</span>
                  </div>
                </div>

                {/* SVG + Actor Vertices Triangle Canvas (Exact 600:520 ratio for centered rings) */}
                <div className="relative mx-auto mb-3 aspect-[600/520] w-full max-w-[600px]">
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
                      stroke="url(#triadBaseGrad)"
                      strokeWidth={showFlowEdges ? 3.5 : 2}
                      opacity={showFlowEdges ? 0.95 : 0.38}
                      strokeDasharray={showFlowEdges ? "10 8" : undefined}
                      className={`transition-all duration-300 ${showFlowEdges ? "animate-triad-flow" : ""
                        }`}
                    />

                    {/* Spokes + Orbit Rings */}
                    {(Object.values(ACTORS) as ActorConfig[]).map((actor) => {
                      const isSelected = actor.id === currentActor;
                      const showRing =
                        (currentMode === "within" && isSelected) ||
                        currentMode === "intelligence";
                      const spokeOpacity =
                        currentMode === "within"
                          ? isSelected
                            ? 0.9
                            : 0.35
                          : currentMode === "intelligence"
                            ? 0.72
                            : 0.55;

                      return (
                        <g key={actor.id}>
                          <line
                            x1={actor.spokeX1}
                            y1={actor.spokeY1}
                            x2={300}
                            y2={275}
                            stroke={
                              isSelected || currentMode !== "within"
                                ? "#0668E1"
                                : "#B2D0F6"
                            }
                            strokeWidth="2"
                            strokeDasharray="6 3"
                            opacity={spokeOpacity}
                            className={`transition-opacity duration-300 ${showFlowEdges ? "animate-triad-flow" : ""
                              }`}
                          />
                          <g transform={`translate(${actor.ringCx}, ${actor.ringCy})`}>
                            <circle
                              cx={0}
                              cy={0}
                              r="60"
                              fill="none"
                              stroke="#0668E1"
                              strokeWidth="2"
                              strokeDasharray="12 8"
                              opacity={
                                showRing
                                  ? currentMode === "intelligence"
                                    ? 0.75
                                    : 0.95
                                  : 0
                              }
                              className="animate-[spin_13s_linear_infinite] transition-opacity duration-300 motion-reduce:animate-none"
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
                          className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1 text-left transition-all duration-200 hover:scale-105 sm:gap-2 sm:px-3 sm:py-2 ${isBrandActive
                            ? "border-[#0668E1] bg-[linear-gradient(203.87deg,#0075FF_15.37%,#004BA6_84.69%)] text-white shadow-[0_10px_28px_rgba(6,104,225,0.28)]"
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

                {/* Inspector Card Below Triangle */}
                <div className="rounded-lg border border-[#DEEDFF] bg-[#F2F8FF] p-[clamp(12px,1.8vw,16px)]">
                  <div className="mb-2 flex flex-col items-start justify-between gap-2 border-b border-[#DEEDFF] pb-2 sm:flex-row sm:items-center">
                    <div className="inline-flex items-center text-xl font-bold text-[#1B1C17]">
                      <span>{inspector.title}</span>
                    </div>
                    <span className="text-lg font-medium text-[#525252] sm:text-right">
                      {inspector.summary}
                    </span>
                  </div>

                  <div
                    role="group"
                    aria-label="Alignment progression steps"
                    className="mb-2 grid grid-cols-1 gap-2 sm:grid-cols-3"
                  >
                    {inspector.steps.map((step, index) => {
                      const isActiveStep = currentStep === index;
                      return (
                        <button
                          key={step.title}
                          type="button"
                          aria-pressed={isActiveStep}
                          onClick={() => setCurrentStep(index)}
                          className={`relative cursor-pointer overflow-hidden rounded-md border px-3 py-2 text-left transition-all duration-200 ${isActiveStep
                            ? "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini"
                            : "border-[#DEEDFF] bg-white/75 text-[#525252] hover:border-[#B2D0F6] hover:bg-white"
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
                          <strong className="block text-xl font-bold text-[#1B1C17]">
                            {step.title}
                          </strong>
                        </button>
                      );
                    })}
                  </div>

                  <div className="min-h-[42px] text-base leading-relaxed text-[#303030]">
                    <strong className="text-[#1B1C17]">{activeStep.title}:</strong>{" "}
                    {activeStep.question}
                  </div>

                  <p className="mt-1.5 text-lg font-medium text-[#0668E1]">{hubMeta.hint}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
