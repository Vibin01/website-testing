"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeMotionConfig, Reveal } from "@/app/home/MotionReveal";
import { GradientButton } from "@/components/common/Button/GradientButton";
import { accentClosingTitle, accentLastSentence } from "@/components/common/accentLastSentence";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.primethic.connectec";

export type RoleSystemType = "recruiter" | "candidate";

export interface RoleSolutionConfig {
  role: RoleSystemType;
  slug: string;
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    lead: string;
    secondaryLabel: string;
    secondaryHref: string;
    trust: string;
  };
  challenge: {
    eyebrow: string;
    titleLine1: string;
    titleLine2?: string;
    lead: string;
    cards: {
      num: string;
      label?: string;
      title: string;
      copy: string;
    }[];
    bridge: string;
  };
  workflow: {
    id: string;
    eyebrow: string;
    title: string;
    lead: string;
    cards: {
      step: string;
      title: string;
      copy: string;
      see: string[];
      act: string[];
    }[];
    bridge?: string;
  };
  sequence: {
    id?: string;
    eyebrow: string;
    title: string;
    lead: string;
    steps: {
      num: string;
      label: string;
      sub?: string;
    }[];
    bridge?: string;
    takeaway?: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    principle: string;
    copy: string;
    secondaryLabel: string;
    secondaryHref: string;
    trust: string;
  };
}

const RECRUITER_SUITE = [
  {
    slug: "manage-interview-scheduling",
    num: "01 · COORDINATE",
    title: "Easy Scheduler",
    desc: "Interview schedules and responses",
    href: "/solutions/recruiter-alignment-system/manage-interview-scheduling",
  },
  {
    slug: "predict-interview-no-shows",
    num: "02 · ANTICIPATE",
    title: "Easy Predictor",
    desc: "Participation signals and follow-up",
    href: "/solutions/recruiter-alignment-system/predict-interview-no-shows",
  },
  {
    slug: "collect-interview-feedback",
    num: "03 · EVALUATE",
    title: "Easy Evaluator",
    desc: "Feedback and candidate communication",
    href: "/solutions/recruiter-alignment-system/collect-interview-feedback",
  },
  {
    slug: "improve-offer-to-joining-conversion",
    num: "04 · ENGAGE",
    title: "Easy Facilitator",
    desc: "Post-offer engagement and joining",
    href: "/solutions/recruiter-alignment-system/improve-offer-to-joining-conversion",
  },
];

const CANDIDATE_SUITE = [
  {
    slug: "manage-interview-schedule",
    num: "01 · COORDINATE",
    title: "Easy Scheduler",
    desc: "Interview plans and responses",
    href: "/solutions/candidate-alignment-system/manage-interview-schedule",
  },
  {
    slug: "verified-employer-interview-insights",
    num: "02 · PREPARE",
    title: "Easy Reviewer",
    desc: "Verified employer insights",
    href: "/solutions/candidate-alignment-system/verified-employer-interview-insights",
  },
  {
    slug: "interview-feedback-for-candidates",
    num: "03 · LEARN",
    title: "Easy Evaluator",
    desc: "Outcomes and shared feedback",
    href: "/solutions/candidate-alignment-system/interview-feedback-for-candidates",
  },
  {
    slug: "manage-job-offers",
    num: "04 · DECIDE",
    title: "Easy Facilitator",
    desc: "Offers and joining decisions",
    href: "/solutions/candidate-alignment-system/manage-job-offers",
  },
];

const STEP_ACCENTS = [
  "bg-[#0668E1]",
  "bg-[#0668E1]",
  "bg-[#0668E1]",
  "bg-[#0668E1]",
];

function splitDotLines(text: ReactNode, accentLast = false) {
  if (typeof text !== "string") return text;
  if (accentLast) {
    return accentLastSentence(text);
  }
  const parts = text.split(/(?<=\.)\s+(?=[A-Z])/);
  if (parts.length <= 1) return text;
  return parts.map((part, i) => (
    <span key={i} className="block">
      {part}
    </span>
  ));
}

export default function RoleSolutionPageView({
  config,
  heroWidget,
}: {
  config: RoleSolutionConfig;
  heroWidget: ReactNode;
}) {
  const isRecruiter = config.role === "recruiter";
  const suiteItems = isRecruiter ? RECRUITER_SUITE : CANDIDATE_SUITE;
  const roleMainHref = isRecruiter
    ? "/recruiter-alignment-system"
    : "/candidate-alignment-system";

  return (
    <HomeMotionConfig>
      <main id="top" className="overflow-x-clip bg-white text-[#1B1C17]">
        {/* Section 1: Home-Style Light Gradient Hero + Interactive Widget */}
        <section className="w-full border-b border-white bg-white py-[clamp(44px,calc(84/1920*100vw),84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-start gap-[clamp(32px,calc(92/1920*100vw),92px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[0.96fr_1.04fr]">
              <Reveal immediate y={14}>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {config.hero.eyebrow}
                </span>
                <h1 className="text-h1 font-extrabold leading-[1.06] tracking-tight text-[#1B1C17]">
                  {config.hero.titleLine1}
                  {config.hero.titleAccent === "Coordination, Aligned." ? (
                    <span className="block">
                      <span className="text-[#1B1C17]">Coordination,</span>{" "}
                      <span className="text-[#0668E1]">Aligned.</span>
                    </span>
                  ) : (
                    <span className="block text-[#0668E1]">
                      {config.hero.titleAccent}
                    </span>
                  )}
                </h1>
                <p className="mt-4 max-w-[540px] text-base font-medium leading-relaxed text-[#525252]">
                  {config.hero.lead}
                </p>

                <div className="mt-[clamp(20px,calc(28/1920*100vw),28px)] flex flex-col items-stretch gap-3 sm:max-w-[380px]">
                  <GradientButton
                    text="Unlock Connect EC for Free"
                    link={PLAY_STORE_URL}
                    className="w-full"
                  />
                  <GradientButton
                    text={config.hero.secondaryLabel}
                    link={config.hero.secondaryHref}
                    variant="outline"
                    className="w-full"
                  />
                </div>

                <small className="mt-3 block text-lg font-medium text-[#727272]">
                  {config.hero.trust}
                </small>
              </Reveal>

              <Reveal immediate delay={0.12} y={14} className="min-w-0">
                {heroWidget}
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 2: Challenge */}
        <section className="w-full bg-white py-[clamp(36px,calc(76/1920*100vw),76px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="w-full">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {config.challenge.eyebrow}
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                  {config.challenge.titleLine2 ? (
                    <>
                      {config.challenge.titleLine1}{" "}
                      <span className="text-[#0668E1]">
                        {config.challenge.titleLine2}
                      </span>
                    </>
                  ) : (
                    accentLastSentence(config.challenge.titleLine1)
                  )}
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  {config.challenge.lead}
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md md:grid-cols-3">
                {config.challenge.cards.map((card, i) => (
                  <Reveal key={card.title} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                      <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                        {card.label || card.num.replace(/^\d+\s*·?\s*/, "")}
                      </span>
                      <h3 className="exo-2 mt-2.5 text-h5 font-extrabold leading-snug text-[#1B1C17]">
                        {(() => {
                          const parts = card.title.split(
                            /(?<=\.)\s+(?=[^.]+\.?$)/
                          );
                          return parts.length === 2 ? (
                            <>
                              <span className="block">{parts[0]}</span>
                              <span className="block">{parts[1]}</span>
                            </>
                          ) : (
                            card.title
                          );
                        })()}
                      </h3>
                      <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                        {card.copy}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                >
                  <ArrowUpRight className="size-4" />
                </span>
                <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                  {config.challenge.bridge}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Home Clean White Alignment Stage */}
        <section
          id={config.workflow.id}
          className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(36px,calc(76/1920*100vw),76px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <div className="rounded-lg border border-[#B2D0F6] bg-white p-[clamp(20px,calc(44/1920*100vw),44px)] text-[#1B1C17] shadow-web-medium">
                <Reveal className="w-full">
                  <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {config.workflow.eyebrow}
                  </span>
                  <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                    {accentClosingTitle(config.workflow.title)}
                  </h2>
                  <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                    {config.workflow.lead}
                  </p>
                </Reveal>

                <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {config.workflow.cards.map((card, i) => (
                    <Reveal
                      key={card.step}
                      delay={i * 0.06}
                      className="h-full"
                    >
                      <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(14px,calc(20/1920*100vw),20px)] text-[#1B1C17]">
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-[4px] ${STEP_ACCENTS[i] || STEP_ACCENTS[1]
                            }`}
                        />
                        <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                          {card.step.replace(/^\d+\s*·\s*/, "")}
                        </span>
                        <h3 className="exo-2 mt-1 text-h5 font-extrabold text-[#1B1C17]">
                          {splitDotLines(card.title)}
                        </h3>
                        <p className="mt-1.5 text-xl font-medium leading-snug text-[#525252]">
                          {card.copy}
                        </p>

                        <div className="mt-auto grid grid-cols-1 gap-2.5 pt-3.5 sm:grid-cols-2">
                          <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5">
                            <b className="block text-lg font-extrabold uppercase tracking-widest text-[#0668E1]">
                              SEE
                            </b>
                            <ul className="mt-1 space-y-0.5 text-lg font-medium leading-snug text-[#303030]">
                              {card.see.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5">
                            <b className="block text-lg font-extrabold uppercase tracking-widest text-[#0668E1]">
                              ACT
                            </b>
                            <ul className="mt-1 space-y-0.5 text-lg font-medium leading-snug text-[#303030]">
                              {card.act.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>

                {config.workflow.bridge && (
                  <div className="mt-6 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                    <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                      {config.workflow.bridge}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Continuity Sequence */}
        <section
          id={config.sequence.id || "alignment"}
          className="scroll-mt-24 w-full bg-[#F7FAFF] py-[clamp(44px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <div className="grid grid-cols-1 items-start gap-[clamp(28px,calc(64/1920*100vw),64px)] lg:grid-cols-[1.05fr_0.95fr]">
                {/* Left Column: Eyebrow, Heading & Lead */}
                <Reveal className="min-w-0">
                  <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {config.sequence.eyebrow}
                  </span>
                  <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                    {splitDotLines(config.sequence.title, true)}
                  </h2>
                  <p className="mt-4 max-w-[560px] text-base font-medium leading-relaxed text-[#525252]">
                    {config.sequence.lead}
                  </p>
                </Reveal>

                {/* Right Column: 2x2 Step Cards */}
                <Reveal delay={0.08} className="min-w-0">
                  <div
                    aria-label={config.sequence.steps
                      .map((s) => s.label)
                      .join(" → ")}
                    className="grid grid-cols-2 gap-4"
                  >
                    {config.sequence.steps.map((step, i) => {
                      const isLast = i === config.sequence.steps.length - 1;
                      return (
                        <article
                          key={step.label}
                          className={`flex flex-col justify-between rounded-md border p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini ${
                            isLast
                              ? "border-[#0668E1] bg-[#0668E1] text-white"
                              : "border-[#DEEDFF] bg-white text-[#1B1C17]"
                          }`}
                        >
                          <span
                            className={`flex size-10 items-center justify-center rounded-sm text-lg font-extrabold ${
                              isLast
                                ? "bg-white/20 text-white"
                                : "bg-[#E5F1FF] text-[#0668E1]"
                            }`}
                          >
                            {step.num}
                          </span>

                          <div className="mt-6">
                            <h3
                              className={`exo-2 text-h5 font-extrabold ${
                                isLast ? "text-white" : "text-[#0668E1]"
                              }`}
                            >
                              {step.label}
                            </h3>
                            {step.sub && (
                              <p
                                className={`mt-1 text-lg font-medium leading-snug ${
                                  isLast ? "text-white/90" : "text-[#525252]"
                                }`}
                              >
                                {step.sub}
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </Reveal>
              </div>

              {config.sequence.bridge && (
                <div className="mt-5 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                  <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                    {config.sequence.bridge}
                  </p>
                </div>
              )}

              {config.sequence.takeaway && (
                <div className="mt-5 flex items-start gap-3 rounded-md border border-[#B2D0F6] border-l-[4px] border-l-[#0668E1] bg-[#EEF6FF] p-[clamp(14px,calc(20/1920*100vw),20px)] sm:items-center">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                  <p className="text-xl font-semibold leading-relaxed text-[#1B1C17]">
                    {config.sequence.takeaway}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 5: 4-Capability Suite Grid */}
        <section
          id={isRecruiter ? "recruiter-suite" : "candidate-solutions"}
          aria-labelledby="suite-heading"
          className="w-full border-t border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(36px,calc(76/1920*100vw),76px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                <div className="min-w-0 flex-1">
                  <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {isRecruiter
                      ? "CONNECT EC® · RECRUITER ALIGNMENT SYSTEM"
                      : "CONNECT EC® · CANDIDATE ALIGNMENT SYSTEM"}
                  </span>
                  <h2
                    id="suite-heading"
                    className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance"
                  >
                    Four Capabilities.{" "}
                    <span className="text-[#0668E1]">
                      {isRecruiter
                        ? "One Connected Recruiting Flow."
                        : "One Connected Career Journey."}
                    </span>
                  </h2>
                  <p className="mt-2.5 text-base font-medium leading-relaxed text-[#525252]">
                    {isRecruiter
                      ? "See how coordination, participation, evaluation and joining remain connected through four recruiter capabilities."
                      : "Coordinate interviews, prepare with employer insight, learn from shared feedback and make informed offer decisions."}
                  </p>
                </div>

                <Link
                  href={roleMainHref}
                  className="inline-flex shrink-0 items-center gap-1.5 text-base font-bold text-[#0668E1] hover:underline"
                >
                  <span>
                    {isRecruiter
                      ? "Explore Recruiter Alignment"
                      : "Explore Candidate Alignment"}
                  </span>
                  <ArrowUpRight className="size-4.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-md sm:grid-cols-2 xl:grid-cols-4">
                {suiteItems.map((tile) => {
                  const isCurrent = tile.slug === config.slug;
                  return (
                    <Link
                      key={tile.slug}
                      href={tile.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`group flex flex-col rounded-md border p-[clamp(16px,calc(24/1920*100vw),24px)] shadow-web-mini transition-shadow ${isCurrent
                        ? "border-[#0668E1] bg-[#0668E1] text-white shadow-web-medium"
                        : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:shadow-web-medium"
                        }`}
                    >
                      <small
                        className={`text-lg font-bold uppercase tracking-widest ${isCurrent ? "text-white" : "text-[#0668E1]"
                          }`}
                      >
                        {tile.num.replace(/^\d+\s*·\s*/, "")}
                      </small>
                      <strong className="exo-2 mt-2 text-h5 font-extrabold">
                        {tile.title}
                      </strong>
                      <span
                        className={`mt-1 text-lg font-medium ${isCurrent ? "text-white" : "text-[#525252]"
                          }`}
                      >
                        {tile.desc}
                      </span>
                      <span
                        className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-lg font-bold transition-colors ${isCurrent
                          ? "text-white"
                          : "text-[#1B1C17] group-hover:text-[#0668E1]"
                          }`}
                      >
                        {isCurrent ? (
                          <>
                            <span>Current Solution</span>
                            <ArrowRight
                              className="size-4 shrink-0 text-white"
                              aria-hidden="true"
                            />
                          </>
                        ) : (
                          <>
                            <span>Explore solution</span>
                            <ArrowRight
                              className="size-4 shrink-0"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Closing CTA */}
        <section className="closing-cta-bg w-full border-t border-[#DEEDFF] py-[clamp(44px,calc(84/1920*100vw),84px)] text-center text-[#1B1C17]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <Reveal className="w-full px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <span className="mb-md inline-block rounded-full bg-white px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                {config.closing.eyebrow}
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                {accentClosingTitle(config.closing.title)}
              </h2>
              <p className="mx-auto mt-3 max-w-[720px] text-base font-medium leading-relaxed text-[#303030]">
                {config.closing.copy}
              </p>

              <div
                aria-hidden="true"
                className="mx-auto my-6 h-px w-[min(560px,85%)] bg-[#B2D0F6]"
              />

              <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
                {config.closing.principle
                  .split(/(?<=\.)\s+(?=[A-Z])/)
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xl font-bold text-[#1B1C17]"
                    >
                      <img
                        src="/icons/tick-gradient-icon.svg"
                        alt=""
                        aria-hidden="true"
                        className="size-5 shrink-0 object-contain"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>

              <div className="mt-7 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <GradientButton
                  text="Unlock Connect EC for Free"
                  link={PLAY_STORE_URL}
                  variant="primary"
                  className="w-full sm:w-fit"
                />
                <GradientButton
                  text={config.closing.secondaryLabel}
                  link={config.closing.secondaryHref}
                  variant="outline"
                  className="w-full bg-white/35 hover:bg-white/70 sm:w-fit"
                />
              </div>

              <small className="mt-4 block text-lg font-medium text-[#1B1C17]">
                {config.closing.trust}
              </small>
            </Reveal>
          </div>
        </section>
      </main>
    </HomeMotionConfig>
  );
}
