"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";
import { Reveal } from "./MotionReveal";

type PortalActor = {
  id: string;
  label: string;
  href: string;
  ariaLabel: string;
  avatar: string;
  ringClass: string;
  pillHoverClass: string;
  arrowClass: string;
};

const portalActors: PortalActor[] = [
  {
    id: "employer",
    label: "Employer",
    href: "https://employer.connectec.app/login",
    ariaLabel: "Continue to employer login (opens in a new tab)",
    avatar: "/icons/employer-round-icon.svg",
    ringClass: "border-[#0668E1]",
    pillHoverClass: "group-hover:border-[#0668E1] group-hover:text-[#0668E1]",
    arrowClass: "text-[#0668E1]",
  },
  {
    id: "recruiter",
    label: "Recruiter",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
    ariaLabel: "Continue to recruiter app on Google Play (opens in a new tab)",
    avatar: "/icons/recruiters-round-icon.svg",
    ringClass: "border-[#0F9D8A]",
    pillHoverClass: "group-hover:border-[#0F9D8A] group-hover:text-[#047857]",
    arrowClass: "text-[#0F9D8A]",
  },
  {
    id: "candidate",
    label: "Candidate",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
    ariaLabel: "Continue to candidate app on Google Play (opens in a new tab)",
    avatar: "/icons/candidate-round-icon.svg",
    ringClass: "border-[#6D5DF6]",
    pillHoverClass: "group-hover:border-[#6D5DF6] group-hover:text-[#5B4AE6]",
    arrowClass: "text-[#6D5DF6]",
  },
];

export default function HeroPortalHighlightSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative w-full overflow-hidden border-b border-[#DEEDFF] bg-[radial-gradient(circle_at_50%_0%,rgba(6,104,225,0.06)_0%,transparent_55%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_100%)] py-[clamp(44px,7vw,84px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="mx-auto max-w-[960px] px-[clamp(16px,5vw,64px)] text-center">
          {/* Kicker + Main Display Heading */}
          <Reveal immediate y={16}>
            <p className="mb-[clamp(10px,2vw,16px)] inline-flex items-center justify-center gap-xs text-h5 font-extrabold text-[#0668E1]">
              <span>The Hiring Alignment System</span>
              <img
                src="/icons/tm-badge.svg"
                alt="TM"
                className="inline size-iconsize-sm scale-90"
              />
            </p>

            <h1
              id="hero-title"
              className="mx-auto mb-[clamp(20px,3vw,28px)] text-h1 font-extrabold leading-[1.08] tracking-tight text-[#1B1C17]"
            >
              Alignment Preserves
              <span className="block text-[#0668E1]">Hiring Continuity.</span>
            </h1>
          </Reveal>

          {/* Horizontal Actor Portal Strip */}
          <div
            aria-label="Employer, Recruiter, and Candidate portals"
            className="mx-auto mb-[clamp(14px,2.5vw,20px)] flex max-w-[540px] items-start justify-center gap-[clamp(10px,3vw,24px)]"
          >
            {portalActors.map((actor, index) => (
              <Reveal
                key={actor.id}
                immediate
                delay={0.08 + index * 0.08}
                y={14}
                className="flex w-[clamp(86px,22vw,108px)] flex-[0_1_clamp(86px,22vw,108px)] justify-center"
              >
                <a
                  href={actor.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={actor.ariaLabel}
                  className="group flex w-full flex-col items-center rounded-md text-[#1B1C17] no-underline transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0668E1]"
                >
                  <div
                    className={`relative flex size-[clamp(68px,14vw,84px)] items-center justify-center rounded-full border-2 bg-white p-1 shadow-web-mini transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-web-small ${actor.ringClass}`}
                  >
                    <ProgressiveSvgImage
                      src={actor.avatar}
                      alt={actor.label}
                      className="size-full rounded-full bg-[#F2F8FF] object-contain"
                    />
                  </div>

                  <span
                    className={`mt-2 inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#DEEDFF] bg-white px-3 py-0.5 text-lg font-bold text-[#1B1C17] shadow-xs transition-colors duration-200 ${actor.pillHoverClass}`}
                  >
                    <span>{actor.label}</span>
                    <ArrowUpRight className={`size-3.5 ${actor.arrowClass}`} aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal immediate delay={0.22} y={14}>
            {/* Aligned Status */}
            <div className="my-1 inline-flex items-center gap-2 text-h3 font-extrabold tracking-tight text-[#0668E1]">
              <span
                className="size-2.5 rounded-full bg-[#10A37F] shadow-[0_0_0_4px_rgba(16,163,127,0.18)]"
                aria-hidden="true"
              />
              <span>Aligned</span>
            </div>

            {/* Brand Attribution */}
            <p className="mt-1 text-xl font-semibold text-[#727272]">Powered by</p>
            <div className="mb-[clamp(18px,3vw,26px)] mt-0.5 inline-flex items-start justify-center gap-1 text-h2 font-extrabold leading-tight tracking-tight text-[#0668E1]">
              <span>Connect EC</span>
              <sup className="mt-2 text-base font-bold">®</sup>
            </div>

            {/* Anchor CTA */}
            <div className="flex justify-center">
              <Link
                href="#continuity-triad-section"
                className="group inline-flex h-btn-h items-center justify-center gap-2 rounded-md border-2 border-[#0668E1] bg-[linear-gradient(203.87deg,#0075FF_15.37%,#004BA6_84.69%)] px-[clamp(18px,3vw,30px)] text-base font-bold text-white shadow-web-small transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>Explore Your Alignment</span>
                <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
