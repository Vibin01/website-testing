"use client";

import Link from "next/link";
import { Reveal } from "./MotionReveal";

const ASPIRATION_FLOW = [
  {
    label: "Aspiration",
    text: "Everyone Aspires Seamless Yield",
    cardClass: "border-[#FDE68A]/40 bg-white/10 text-white",
    labelClass: "text-[#FDE68A]",
  },
  {
    label: "Alignment",
    text: "Everyone Aligns for Seamless Yield",
    cardClass: "border-[#99F6E4]/40 bg-white/10 text-white",
    labelClass: "text-[#CCFBF1]",
  },
  {
    label: "Achievement",
    text: "Everyone Achieves Seamless Yield",
    highlight: true,
    cardClass: "border-[#A7F3D0] bg-white text-[#1B1C17] shadow-web-medium",
    labelClass: "text-[#047857]",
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
      className="w-full border-b border-white/20 bg-[linear-gradient(190.87deg,#0075FF_15.37%,#004BA6_84.69%)] py-[clamp(40px,6.5vw,84px)] text-center text-white"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[clamp(16px,5vw,64px)]">
          <Reveal>
            <span className="mb-md inline-block rounded-full border border-white/30 bg-white/15 px-md py-1 text-xl font-bold uppercase tracking-widest text-white">
              From Aspiration to Achievement
            </span>

            <h2
              id="aspiration-title"
              className="text-h2 font-extrabold leading-tight tracking-tight text-white"
            >
              Seamless Yield Begins{" "}
              <span className="text-[#DEEDFF]">with Alignment.</span>
            </h2>

            <p className="mx-auto mt-3 max-w-[680px] text-base font-medium text-[#EEF6FF]">
              When decisions, follow-through and hiring priorities stay connected,
              each actor can move toward Seamless Yield.
            </p>
          </Reveal>

          <div className="mx-auto mt-[clamp(24px,4vw,36px)] grid max-w-[960px] grid-cols-1 gap-md sm:grid-cols-3">
            {ASPIRATION_FLOW.map((step, index) => (
              <Reveal key={step.label} delay={0.08 + index * 0.1}>
                <article
                  className={`h-full rounded-md border p-[clamp(16px,2.2vw,24px)] ${step.cardClass}`}
                >
                  <strong
                    className={`mb-1 block text-sm font-bold uppercase tracking-widest ${step.labelClass}`}
                  >
                    {step.label}
                  </strong>
                  <span className="block text-h6 font-bold leading-snug">
                    {step.text}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.22}>
            <p className="mt-[clamp(24px,4vw,36px)] text-h5 font-extrabold text-white">
              Hiring Alignment Made EASY
            </p>

            <nav
              aria-label="Explore Connect EC by role"
              className="mx-auto mt-4 flex max-w-[850px] flex-wrap items-center justify-center gap-x-[clamp(20px,5vw,56px)] gap-y-2"
            >
              {CLOSING_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-1 text-base font-bold text-[#DEEDFF] transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
