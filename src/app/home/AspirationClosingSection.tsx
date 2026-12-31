"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./MotionReveal";

const ASPIRATION_FLOW = [
  {
    label: "Aspiration",
    lines: ["Everyone", "Aspires", "Seamless", "Yield"],
  },
  {
    label: "Alignment",
    lines: ["Everyone", "Aligns for", "Seamless", "Yield"],
  },
  {
    label: "Achievement",
    lines: ["Everyone", "Achieves", "Seamless", "Yield"],
  },
];

const CLOSING_LINKS = [
  { label: "For Employers", href: "/employer-alignment-system" },
  { label: "For Recruiters", href: "/recruiter-alignment-system" },
  { label: "For Candidates", href: "/candidate-alignment-system" },
];

export default function AspirationClosingSection() {
  return (
    <section
      aria-labelledby="aspiration-title"
      className="relative w-full overflow-hidden bg-[#F5F9FF] py-[clamp(36px,calc(84/1920*100vw),84px)] text-[#1B1C17]"
    >

      <div className="relative z-10 mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          {/* Top Row: Left Headline & Copy + Right 3 White Cards */}
          <div className="grid grid-cols-1 items-center gap-[clamp(24px,calc(48/1920*100vw),48px)] lg:grid-cols-[0.82fr_1.18fr]">
            {/* Left Intro */}
            <Reveal className="min-w-0 text-left">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                FROM ASPIRATION TO ACHIEVEMENT
              </span>
              <h2
                id="aspiration-title"
                className="text-h2 font-extrabold leading-snug tracking-normal text-[#1B1C17]"
              >
                Seamless Yield
                <br />
                Begins with
                <br />
                <span className="text-[#0668E1]">Alignment.</span>
              </h2>

              <p className="mt-2.5 max-w-[460px] text-base font-medium leading-relaxed text-[#303030]">
                When decisions, follow-through and hiring priorities stay
                connected, each actor can move toward Seamless Yield.
              </p>
            </Reveal>

            {/* Right 3 White Cards */}
            <div className="grid w-full grid-cols-1 justify-items-center gap-[clamp(10px,calc(18/1920*100vw),18px)] sm:grid-cols-3 sm:justify-items-stretch lg:ml-auto lg:max-w-[740px]">
              {ASPIRATION_FLOW.map((step, index) => (
                <Reveal
                  key={step.label}
                  delay={0.06 + index * 0.08}
                  className="h-full w-[175px] sm:w-full"
                >
                  <article className="flex h-full w-full flex-col justify-between rounded-md border border-[#DEEDFF] bg-white p-[clamp(14px,calc(24/1920*100vw),24px)] text-left shadow-web-mini">
                    <strong className="mb-sm block text-[clamp(15px,calc(22/1920*100vw),22px)] font-bold text-[#0668E1]">
                      {step.label}
                    </strong>
                    <span className="block text-base font-bold leading-snug text-[#1B1C17]">
                      {step.lines.map((line) => (
                        <span key={line} className="block whitespace-nowrap">
                          {line}
                          {line === "Yield" &&
                            (index === 0 ||
                              index === ASPIRATION_FLOW.length - 1) && (
                              <img
                                src="/icons/tm-badge-black.svg"
                                alt="TM"
                                className="ml-0.5 inline size-[0.85em] align-super"
                              />
                            )}
                        </span>
                      ))}
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Bottom White Card Bar: Hiring Alignment Made EASY + 3 Role Buttons */}
          <Reveal delay={0.18}>
            <div className="mt-[clamp(24px,calc(48/1920*100vw),48px)] rounded-md border border-[#DEEDFF] bg-white p-md shadow-web-medium min-[1281px]:p-[clamp(22px,calc(34/1920*100vw),34px)]">
              <p className="mb-sm text-left text-h6 font-extrabold text-[#1B1C17] min-[1281px]:mb-[clamp(14px,calc(22/1920*100vw),22px)]">
                Hiring Alignment Made EASY
              </p>

              <nav
                aria-label="Explore Connect EC by role"
                className="grid grid-cols-1 gap-sm sm:grid-cols-3 min-[1281px]:gap-[clamp(14px,calc(22/1920*100vw),22px)]"
              >
                {CLOSING_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex h-btn-h items-center justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-white px-md text-left text-xl font-bold text-[#1B1C17] transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-[#0668E1] hover:bg-[#0668E1] hover:text-white hover:shadow-[0_8px_25px_rgba(0,117,255,0.35)] focus-visible:border-[#0668E1] focus-visible:bg-[#0668E1] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0668E1]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-iconsize-sm shrink-0 text-[#1B1C17] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white group-focus-visible:text-white"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
