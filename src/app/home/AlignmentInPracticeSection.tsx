"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./MotionReveal";

type PracticeStep = {
  title: string;
  description: string;
};

type PracticeRole = {
  id: "candidate" | "recruiter" | "employer";
  name: string;
  title: string;
  hook: string;
  steps: PracticeStep[];
};

const ROLE_THEME: Record<
  PracticeRole["id"],
  {
    tabActive: string;
    tabHover: string;
    banner: string;
    panelBorder: string;
    eyebrowText: string;
  }
> = {
  candidate: {
    tabActive: "border-primary bg-primary text-white shadow-web-mini",
    tabHover: "hover:border-primary hover:text-primary",
    banner: "bg-primary",
    panelBorder: "border-[#B2D0F6]",
    eyebrowText: "text-[#DEEDFF]",
  },
  recruiter: {
    tabActive: "border-primary bg-primary text-white shadow-web-mini",
    tabHover: "hover:border-primary hover:text-primary",
    banner: "bg-primary",
    panelBorder: "border-[#B2D0F6]",
    eyebrowText: "text-[#DEEDFF]",
  },
  employer: {
    tabActive: "border-primary bg-primary text-white shadow-web-mini",
    tabHover: "hover:border-primary hover:text-primary",
    banner: "bg-primary",
    panelBorder: "border-[#B2D0F6]",
    eyebrowText: "text-[#DEEDFF]",
  },
};

const STEP_THEME = [
  {
    card: "bg-[#FCFDFF] border-[#DEEDFF]",
    num: "text-[#0668E1]",
  },
  {
    card: "bg-[#FCFDFF] border-[#DEEDFF] shadow-web-mini",
    num: "text-[#0668E1]",
  },
  {
    card: "bg-[#FCFDFF] border-[#DEEDFF]",
    num: "text-[#0668E1]",
  },
];

const PRACTICE_ROLES: PracticeRole[] = [
  {
    id: "candidate",
    name: "Candidate",
    title: "Interview completed. Feedback pending.",
    hook: "The candidate is ready to understand the outcome. The next step depends on an update.",
    steps: [
      {
        title: "What was expected",
        description:
          "The panel completes the interview and the candidate expects an outcome or status update.",
      },
      {
        title: "What changed",
        description:
          "The evaluation remains pending. The candidate cannot yet tell whether to prepare for another stage.",
      },
      {
        title: "What follows",
        description:
          "The recruiter can check with the panel and share the available status, feedback and next step.",
      },
    ],
  },
  {
    id: "recruiter",
    name: "Recruiter",
    title: "Interview accepted. Participation uncertain.",
    hook: "The interview is on the calendar. A later confirmation remains unanswered as the time approaches.",
    steps: [
      {
        title: "What was expected",
        description:
          "The candidate accepts the invitation and the recruiter coordinates the interview with the panel.",
      },
      {
        title: "What changed",
        description:
          "A later confirmation remains pending. The original acceptance is recorded, but attendance is uncertain.",
      },
      {
        title: "What follows",
        description:
          "The recruiter can review the available intervention window, reconfirm or discuss rescheduling while time remains.",
      },
    ],
  },
  {
    id: "employer",
    name: "Employer",
    title: "Offer accepted. Joining commitment changes.",
    hook: "A change to the agreed start date puts the hiring plan back in view.",
    steps: [
      {
        title: "What was expected",
        description:
          "The candidate accepts the offer and a joining date is agreed. The employer plans around the expected start.",
      },
      {
        title: "What changed",
        description:
          "The candidate communicates a change in availability or intent. The planned start may need revision.",
      },
      {
        title: "What follows",
        description:
          "The recruiter clarifies the candidate’s decision. The employer can review the affected role, priorities and target.",
      },
    ],
  },
];

export default function AlignmentInPracticeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeRole = PRACTICE_ROLES[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % PRACTICE_ROLES.length;
    else if (event.key === "ArrowLeft") next = (index + PRACTICE_ROLES.length - 1) % PRACTICE_ROLES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = PRACTICE_ROLES.length - 1;
    if (next < 0) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby="practice-title"
      className="w-full bg-[#F5F9FF] py-[clamp(36px,calc(76/1920*100vw),76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          {/* Header */}
          <Reveal className="mx-auto mb-[clamp(20px,calc(32/1920*100vw),32px)] max-w-[790px] text-center">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              Alignment in Practice
            </span>
            <h2
              id="practice-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]"
            >
              Three Actors.{" "}
              <span className="text-[#0668E1]">
                Three Moments of Follow-Through.
              </span>
            </h2>
            <p className="mt-2.5 text-base font-medium text-[#525252]">
              Explore how feedback, participation and joining commitments shape
              the next action for each actor through Connect EC.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            {/* Role Filter Tabs */}
            <div
              role="tablist"
              aria-label="Select an actor"
              className="mb-[clamp(16px,calc(24/1920*100vw),24px)] flex flex-wrap justify-center gap-2 md:gap-md"
            >
              {PRACTICE_ROLES.map((role, index) => {
                const isSelected = activeIndex === index;
                const roleTheme = ROLE_THEME[role.id];
                return (
                  <button
                    key={role.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`practice-tab-${index}`}
                    aria-controls="practice-panel"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`inline-flex min-h-btn-h cursor-pointer items-center justify-center rounded-sm border px-[clamp(14px,calc(28/1920*100vw),28px)] py-2 text-xl font-bold transition-all duration-200 ${isSelected
                      ? roleTheme.tabActive
                      : `border-[#DEEDFF] bg-white text-[#1B1C17] ${roleTheme.tabHover}`
                      }`}
                  >
                    {role.name}
                  </button>
                );
              })}
            </div>

            {/* Interactive Scenario Panel */}
            <div
              id="practice-panel"
              role="tabpanel"
              aria-labelledby={`practice-tab-${activeIndex}`}
              className={`overflow-hidden rounded-md border bg-white shadow-web-medium transition-colors duration-300 ${ROLE_THEME[activeRole.id].panelBorder}`}
            >
              <div
                className={`${ROLE_THEME[activeRole.id].banner} min-h-[120px] px-[clamp(16px,calc(28/1920*100vw),28px)] py-[clamp(18px,calc(26/1920*100vw),26px)] text-white transition-all duration-300 md:min-h-[118px]`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRole.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span
                      className={`block text-sm font-bold uppercase tracking-widest ${ROLE_THEME[activeRole.id].eyebrowText}`}
                    >
                      {activeRole.name} · Illustrative scenario
                    </span>
                    <h3 className="exo-2 mt-1 text-h5 font-extrabold leading-snug text-white">
                      {activeRole.title}
                    </h3>
                    <p className="mt-1.5 text-xl font-medium text-[#EEF6FF]">
                      {activeRole.hook}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  aria-live="polite"
                  className="grid grid-cols-1 gap-md p-[clamp(16px,calc(28/1920*100vw),28px)] md:grid-cols-3"
                >
                  {activeRole.steps.map((step, stepIndex) => {
                    const stepStyle = STEP_THEME[stepIndex] || STEP_THEME[0];
                    return (
                      <article
                        key={step.title}
                        className={`rounded-md border p-[clamp(14px,calc(20/1920*100vw),20px)] transition-all duration-300 md:min-h-[160px] ${stepStyle.card}`}
                      >
                        <span
                          className={`block text-md font-bold uppercase tracking-wider ${stepStyle.num}`}
                        >
                          0{stepIndex + 1}
                        </span>
                        <h4 className="mt-1 mb-1.5 text-h6 font-bold text-[#1B1C17]">
                          {step.title}
                        </h4>
                        <p className="text-xl font-medium leading-relaxed text-[#525252]">
                          {step.description}
                        </p>
                      </article>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
