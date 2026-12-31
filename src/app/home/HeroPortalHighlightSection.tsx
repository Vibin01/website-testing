"use client";

import { ArrowUpRight } from "lucide-react";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";
import { GradientButton } from "@/components/common/Button/GradientButton";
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
    ringClass: "border-[#0668E1]",
    pillHoverClass: "group-hover:border-[#0668E1] group-hover:text-[#0668E1]",
    arrowClass: "text-[#0668E1]",
  },
  {
    id: "candidate",
    label: "Candidate",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
    ariaLabel: "Continue to candidate app on Google Play (opens in a new tab)",
    avatar: "/icons/candidate-round-icon.svg",
    ringClass: "border-[#0668E1]",
    pillHoverClass: "group-hover:border-[#0668E1] group-hover:text-[#0668E1]",
    arrowClass: "text-[#0668E1]",
  },
];

export default function HeroPortalHighlightSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative w-full overflow-hidden border-b border-[#DEEDFF] bg-[radial-gradient(circle_at_50%_0%,rgba(6,104,225,0.06)_0%,transparent_55%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_100%)] py-[clamp(44px,calc(84/1920*100vw),84px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="mx-auto max-w-[960px] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] text-center">
          {/* Kicker + Main Display Heading */}
          <Reveal immediate y={16}>
            <p className="mb-[clamp(10px,calc(16/1920*100vw),16px)] inline-flex items-center justify-center text-h5 font-extrabold text-[#0668E1]">
              <span>The Hiring Alignment System</span>
              <img
                src="/icons/tm-badge.svg"
                alt="TM"
                className="ml-0.5 inline size-[0.65em] -translate-y-1.5"
              />
            </p>

            <h1
              id="hero-title"
              className="mx-auto mb-[clamp(20px,calc(28/1920*100vw),28px)] text-[clamp(30px,calc(64_/_1920*100vw),64px)] font-extrabold leading-[1.08] tracking-tight text-[#1B1C17]"
            >
              Alignment Preserves
              <span className="block text-[#0668E1]">Hiring Continuity.</span>
            </h1>
          </Reveal>

          {/* Horizontal Actor Portal Strip */}
          <div
            aria-label="Employer, Recruiter, and Candidate portals"
            className="mx-auto mb-[clamp(6px,calc(10/1920*100vw),10px)] flex max-w-[600px] items-start justify-center gap-[clamp(16px,calc(40/1920*100vw),40px)]"
          >
            {portalActors.map((actor, index) => (
              <Reveal
                key={actor.id}
                immediate
                delay={0.08 + index * 0.08}
                y={14}
                className="flex min-w-0 flex-1 max-w-[108px] justify-center"
              >
                <a
                  href={actor.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={actor.ariaLabel}
                  className="group flex w-full min-w-0 flex-col items-center rounded-md text-[#1B1C17] no-underline transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0668E1]"
                >
                  <div
                    className={`relative flex size-[clamp(62px,15vw,84px)] items-center justify-center rounded-full border-2 bg-white p-1 shadow-web-mini transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-web-small ${actor.ringClass}`}
                  >
                    <ProgressiveSvgImage
                      src={actor.avatar}
                      alt={actor.label}
                      className="size-full rounded-full bg-[#F2F8FF] object-contain"
                    />
                  </div>

                  <span
                    className={`mt-2 inline-flex max-w-full items-center gap-0.5 whitespace-nowrap rounded-full border border-[#DEEDFF] bg-white px-[clamp(6px,calc(12/1920*100vw),12px)] py-0.5 text-sm font-bold text-[#1B1C17] shadow-xs transition-colors duration-200 sm:gap-1 sm:text-lg ${actor.pillHoverClass}`}
                  >
                    <span>{actor.label}</span>
                    <ArrowUpRight className={`size-3 shrink-0 sm:size-3.5 ${actor.arrowClass}`} aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal immediate delay={0.22} y={14}>
            {/* Aligned Status */}
            <div className="mb-1 mt-0 inline-flex items-center gap-2 text-h4 font-extrabold tracking-tight text-[#0668E1]">

              <span>Aligned</span>
            </div>

            {/* Brand Attribution */}
            <p className="mt-7 text-xl font-semibold text-[#727272]">Powered by</p>
            <h2 className="mb-[clamp(18px,calc(26/1920*100vw),26px)] mt-0.5 inline-flex items-start justify-center gap-0.5 text-h2 font-extrabold leading-tight tracking-tight text-[#0668E1]">
              <span>
                <span className="text-[#1B1C17]">Connect</span> EC
              </span>
              <sup className="mt-2.5 text-h3 font-bold leading-none">®</sup>
            </h2>

            {/* Anchor CTA */}
            <div className="flex justify-center">
              <GradientButton
                text="Explore Your Alignment"
                link="#continuity-triad-section"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
