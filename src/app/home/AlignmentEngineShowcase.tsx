"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";
import { Reveal } from "./MotionReveal";

type MechanismItem = {
  id: number;
  tabLabel: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
};

const MECHANISM_PALETTE: Record<
  number,
  {
    tabActive: string;
    tabIdleHover: string;
    badgeActive: string;
    badgeIdle: string;
    headingText: string;
    diagramBox: string;
  }
> = {
  1: {
    tabActive: "border-[#0668E1] bg-[#0668E1] text-white shadow-web-mini",
    tabIdleHover: "hover:border-[#B2D0F6] hover:bg-[#EEF6FF]",
    badgeActive: "bg-white text-[#0668E1]",
    badgeIdle: "bg-[#EEF6FF] text-[#0668E1]",
    headingText: "text-[#0668E1]",
    diagramBox: "border-[#DEEDFF] bg-[linear-gradient(135deg,#F2F8FF_0%,#EEF6FF_100%)]",
  },
  2: {
    tabActive: "border-[#0F9D8A] bg-[#0F9D8A] text-white shadow-web-mini",
    tabIdleHover: "hover:border-[#99E2D4] hover:bg-[#ECFDF8]",
    badgeActive: "bg-white text-[#047857]",
    badgeIdle: "bg-[#ECFDF8] text-[#047857]",
    headingText: "text-[#047857]",
    diagramBox: "border-[#99E2D4] bg-[linear-gradient(135deg,#F2FBF9_0%,#ECFDF8_100%)]",
  },
  3: {
    tabActive: "border-[#6D5DF6] bg-[#6D5DF6] text-white shadow-web-mini",
    tabIdleHover: "hover:border-[#C8C1FB] hover:bg-[#F3F1FF]",
    badgeActive: "bg-white text-[#5B4AE6]",
    badgeIdle: "bg-[#F3F1FF] text-[#5B4AE6]",
    headingText: "text-[#5B4AE6]",
    diagramBox: "border-[#C8C1FB] bg-[linear-gradient(135deg,#F7F5FF_0%,#F3F1FF_100%)]",
  },
};

const MECHANISMS: MechanismItem[] = [
  {
    id: 1,
    tabLabel: "Alignment Trigger",
    heading: "Makes the Decision Point Visible",
    description:
      "Defines the expected decision or action and its response window, making the next step clear to the responsible actor.",
    image: "/home/alignment-trigger.svg",
    alt: "Alignment Trigger showing expected decision pathways across continue, redirect, pause, or close.",
  },
  {
    id: 2,
    tabLabel: "Alignment Signal",
    heading: "Makes Follow-Through Visible",
    description:
      "Shows whether an actor responds on time and whether the action that follows remains coherent with the communicated decision.",
    image: "/home/alignment-signal.svg",
    alt: "Decision, response and follow-through connect to the alignment signal.",
  },
  {
    id: 3,
    tabLabel: "Alignment Spectrum",
    heading: "Makes the Wider Pattern Visible",
    description:
      "Brings candidate participation and recruiter follow-through together across hiring interactions to reveal alignment patterns across the hiring ecosystem.",
    image: "/home/alignment-spectrum.svg",
    alt: "Illustrative patterns over time comparing responses and follow-through.",
  },
];

export default function AlignmentEngineShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeMechanism = MECHANISMS[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % MECHANISMS.length;
    else if (event.key === "ArrowLeft") next = (index + MECHANISMS.length - 1) % MECHANISMS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = MECHANISMS.length - 1;
    if (next < 0) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby="engine-title"
      className="w-full border-y border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(36px,6vw,76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="grid grid-cols-1 items-center gap-[clamp(24px,4vw,56px)] px-[clamp(16px,5vw,64px)] lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Column: Intro */}
          <Reveal className="min-w-0">
            <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
              Connect EC · Alignment Architecture
            </span>
            <h2
              id="engine-title"
              className="text-h1 font-extrabold leading-[1.06] tracking-tight text-[#1B1C17]"
            >
              The Alignment{" "}
              <span className="text-[#0668E1]">Engine.</span>
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#1B1C17]">
              Connect EC’s proprietary Alignment Architecture makes Alignment
              Intelligence actionable through three connected behavioural
              mechanisms.
            </p>
            <p className="mt-4 border-l-[3px] border-[#0668E1] pl-3.5 text-xl font-medium leading-relaxed text-[#525252]">
              These scenarios show why follow-through matters. The Engine
              connects expected actions with recorded responses. Candidate
              participation and recruiter updates can then inform employer
              hiring strategy through Connect EC.
            </p>
          </Reveal>

          {/* Right Column: Interactive Mechanism Showcase */}
          <Reveal delay={0.12} className="min-w-0 rounded-md border border-[#B2D0F6] bg-white p-[clamp(14px,2vw,24px)] shadow-web-medium">
            <div
              role="tablist"
              aria-label="Alignment Engine mechanisms"
              className="mb-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {MECHANISMS.map((item, index) => {
                const isSelected = activeIndex === index;
                const mechTheme =
                  MECHANISM_PALETTE[item.id] || MECHANISM_PALETTE[1];
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`mechanism-tab-${index}`}
                    aria-controls="mechanism-panel"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`flex min-w-0 cursor-pointer items-center justify-start gap-2 rounded-md border px-3 py-2.5 text-left text-lg font-bold transition-all duration-200 sm:justify-center ${isSelected
                      ? mechTheme.tabActive
                      : `border-[#DEEDFF] bg-[#F2F8FF] text-[#1B1C17] ${mechTheme.tabIdleHover}`
                      }`}
                  >
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full text-md font-bold ${isSelected
                        ? mechTheme.badgeActive
                        : mechTheme.badgeIdle
                        }`}
                    >
                      {item.id}
                    </span>
                    <span className="leading-tight">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="mechanism-panel"
              role="tabpanel"
              aria-labelledby={`mechanism-tab-${activeIndex}`}
            >
              <div
                className={`overflow-hidden rounded-md border p-[clamp(12px,2vw,18px)] transition-colors duration-300 ${
                  (MECHANISM_PALETTE[activeMechanism.id] || MECHANISM_PALETTE[1])
                    .diagramBox
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMechanism.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-center"
                  >
                    <ProgressiveSvgImage
                      src={activeMechanism.image}
                      alt={activeMechanism.alt}
                      className="block h-auto max-h-[260px] w-full rounded-md object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMechanism.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  aria-live="polite"
                  className="mt-4 border-t border-[#DEEDFF] pt-3.5"
                >
                  <h3
                    className={`text-h5 font-bold transition-colors duration-300 ${
                      (MECHANISM_PALETTE[activeMechanism.id] || MECHANISM_PALETTE[1])
                        .headingText
                    }`}
                  >
                    {activeMechanism.heading}
                  </h3>
                  <p className="mt-1.5 text-xl font-medium leading-relaxed text-[#525252]">
                    {activeMechanism.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
