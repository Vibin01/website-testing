"use client";

import Link from "next/link";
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
      className="relative w-full overflow-hidden bg-[#F5F9FF] py-[clamp(36px,5vw,84px)] text-[#1B1C17]"
    >
      {/* Responsive Rounded Diagonal Blue Gradient Wedge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <defs>
          <linearGradient
            id="aspirationWedgeGrad"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#000689"
              style={{ stopColor: "color(display-p3 0.000 0.024 0.514)" }}
            />
            <stop
              offset="100%"
              stopColor="#0074FF"
              style={{ stopColor: "color(display-p3 0.000 0.447 1.000)" }}
            />
          </linearGradient>
        </defs>
        <path
          d="M 118 560 L 1142 74 Q 1184 54 1206 94 L 1280 226 L 1280 560 Z"
          fill="#D9D9D9"
        />
        <path
          d="M 118 560 L 1142 74 Q 1184 54 1206 94 L 1280 226 L 1280 560 Z"
          fill="url(#aspirationWedgeGrad)"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[clamp(16px,5vw,64px)]">
          {/* Top Row: Left Headline & Copy + Right 3 White Cards */}
          <div className="grid grid-cols-1 items-center gap-[clamp(24px,3.5vw,56px)] lg:grid-cols-[0.82fr_1.18fr]">
            {/* Left Intro */}
            <Reveal className="min-w-0 text-left">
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

              <p className="mt-md max-w-[460px] text-base font-medium leading-relaxed text-[#303030] min-[1281px]:max-w-[640px]">
                When decisions, follow-through and hiring priorities stay
                connected, each actor can move toward Seamless Yield.
              </p>
            </Reveal>

            {/* Right 3 White Cards */}
            <div className="grid grid-cols-1 gap-md sm:grid-cols-3">
              {ASPIRATION_FLOW.map((step, index) => (
                <Reveal
                  key={step.label}
                  delay={0.06 + index * 0.08}
                  className="h-full"
                >
                  <article className="flex h-full min-h-[clamp(150px,13.5vw,240px)] flex-col rounded-md border border-[#DEEDFF] bg-white p-md text-left shadow-web-medium min-[1281px]:p-[clamp(22px,1.8vw,32px)]">
                    <strong className="mb-sm block text-sm md:text-xl font-bold text-[#0668E1]">
                      {step.label}
                    </strong>
                    <span className="block text-base font-bold leading-snug text-[#1B1C17]">
                      {step.lines.map((line) => (
                        <span key={line} className="block whitespace-nowrap">
                          {line}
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
            <div className="mt-[clamp(24px,3.2vw,48px)] rounded-md border border-[#DEEDFF] bg-white p-md shadow-web-medium min-[1281px]:p-[clamp(22px,1.8vw,34px)]">
              <p className="mb-sm text-left text-h5 font-extrabold text-[#1B1C17] min-[1281px]:mb-[clamp(14px,1.2vw,22px)] min-[1281px]:text-[clamp(22px,1.72vw,30px)]">
                Hiring Alignment Made EASY
              </p>

              <nav
                aria-label="Explore Connect EC by role"
                className="grid grid-cols-1 gap-sm sm:grid-cols-3 min-[1281px]:gap-[clamp(14px,1.25vw,22px)]"
              >
                {CLOSING_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center rounded-sm border border-[#DEEDFF] bg-white px-md py-sm text-left text-xl font-bold text-[#1B1C17] transition-colors duration-200 hover:border-[#0668E1] hover:text-[#0668E1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0668E1] min-[1281px]:px-[clamp(20px,1.6vw,30px)] min-[1281px]:py-[clamp(14px,1.15vw,22px)] min-[1281px]:text-[clamp(16px,1.25vw,22px)]"
                  >
                    {link.label}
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
