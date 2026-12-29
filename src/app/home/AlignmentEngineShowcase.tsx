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
    headingText: string;
  }
> = {
  1: {
    tabActive: "border-primary bg-primary text-white shadow-web-mini",
    tabIdleHover: "hover:border-[#B2D0F6] hover:bg-[#F2F8FF]",
    headingText: "text-[#0668E1]",
  },
  2: {
    tabActive: "border-primary bg-primary text-white shadow-web-mini",
    tabIdleHover: "hover:border-[#8FC0FA] hover:bg-[#EEF6FF]",
    headingText: "text-[#0668E1]",
  },
  3: {
    tabActive: "border-primary bg-primary text-white shadow-web-mini",
    tabIdleHover: "hover:border-[#74ACEF] hover:bg-[#E6F0FD]",
    headingText: "text-[#0668E1]",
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
      className="w-full border-y border-[#DEEDFF] bg-white py-[clamp(36px,calc(84/1920*100vw),84px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="grid grid-cols-1 items-start gap-[clamp(24px,calc(64/1920*100vw),64px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[0.88fr_1.12fr]">
          {/* Left Column: Intro */}
          <Reveal className="min-w-0 md:pr-xl md:ml-xl">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              Connect EC · Alignment Architecture
            </span>
            <h2
              id="engine-title"
              className="text-h2 font-extrabold leading-snug tracking-tight text-[#1B1C17]"
            >
              The
              <br className="hidden lg:block" /> Alignment{" "}
              <span className="text-[#0668E1] lg:block">Engine.</span>
            </h2>
            <p className="mt-md text-base font-medium leading-relaxed text-[#1B1C17]">
              Connect EC’s proprietary Alignment Architecture makes Alignment
              Intelligence actionable through three connected behavioural
              mechanisms.
            </p>
            <p className="mt-md rounded-r-md border-l-[2px] border-[#0668E1] bg-[#F2F8FF] px-md py-sm text-xl font-medium leading-relaxed text-[#525252]">
              These scenarios show why follow-through matters. The Engine
              connects expected actions with recorded responses. Candidate
              participation and recruiter updates can then inform employer
              hiring strategy through Connect EC.
            </p>
          </Reveal>

          {/* Right Column: Interactive Mechanism Showcase */}
          <Reveal delay={0.12} className="min-w-0 rounded-lg border border-[#B2D0F6] bg-white p-md shadow-web-medium">
            <div
              role="tablist"
              aria-label="Alignment Engine mechanisms"
              className="mb-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3 min-[1281px]:mb-[clamp(14px,calc(20/1920*100vw),20px)] min-[1281px]:gap-[clamp(8px,calc(12/1920*100vw),12px)]"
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
                    className={`flex min-h-btn-h min-w-0 cursor-pointer items-center justify-center rounded-sm border px-[clamp(14px,calc(28/1920*100vw),28px)] py-2 text-center text-xl font-bold transition-all duration-200 ${isSelected
                      ? mechTheme.tabActive
                      : `border-[#DEEDFF] bg-white text-[#1B1C17] ${mechTheme.tabIdleHover}`
                      }`}
                  >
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
              <div className="overflow-hidden rounded-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMechanism.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[348/180] w-full"
                  >
                    <ProgressiveSvgImage
                      src={activeMechanism.image}
                      alt={activeMechanism.alt}
                      fill
                      className="object-cover "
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
                  className="mt-4 min-h-[5.4em] pt-3.5 sm:min-h-[4.4em]"
                >
                  <h3
                    className={`text-h5 font-bold transition-colors duration-300  text-primary`}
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
