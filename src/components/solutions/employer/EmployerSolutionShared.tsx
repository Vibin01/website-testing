"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { HomeMotionConfig, Reveal } from "@/app/home/MotionReveal";
import { GradientButton } from "@/components/common/Button/GradientButton";
import { accentClosingTitle, accentLastSentence } from "@/components/common/accentLastSentence";

export const EMPLOYER_REGISTER_URL = "https://employer.connectec.app/register";
const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type EmployerSolutionKey =
  | "calibrator"
  | "explorer"
  | "role-tracker"
  | "evaluator"
  | "navigator"
  | "predictor"
  | "facilitator";

const EMPLOYER_SUITE_ITEMS: {
  key: EmployerSolutionKey;
  title: string;
  tag: string;
  href: string;
}[] = [
    {
      key: "calibrator",
      title: "Easy Calibrator",
      tag: "· Targets",
      href: "/solutions/employer-alignment-system/improve-hiring-target-achievement",
    },
    {
      key: "explorer",
      title: "Easy Explorer",
      tag: "· Conditions",
      href: "/solutions/employer-alignment-system/analyze-hiring-workload-and-velocity",
    },
    {
      key: "role-tracker",
      title: "Easy Role Tracker",
      tag: "· Momentum",
      href: "/solutions/employer-alignment-system/track-hiring-progress-and-bottlenecks",
    },
    {
      key: "evaluator",
      title: "Easy Evaluator",
      tag: "· Feedback",
      href: "/solutions/employer-alignment-system/standardize-hiring-communication",
    },
    {
      key: "navigator",
      title: "Easy Navigator",
      tag: "· Declines",
      href: "/solutions/employer-alignment-system/identify-hiring-misalignment-signals",
    },
    {
      key: "predictor",
      title: "Easy Predictor",
      tag: "· Risk Window",
      href: "/solutions/employer-alignment-system/predict-hiring-drop-offs-early",
    },
    {
      key: "facilitator",
      title: "Easy Facilitator",
      tag: "· Offer-to-Join",
      href: "/solutions/employer-alignment-system/improve-offer-acceptance-to-joining",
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

export function EmployerPageShell({ children }: { children: ReactNode }) {
  return (
    <HomeMotionConfig>
      <main className="overflow-x-clip bg-white text-[#1B1C17]">{children}</main>
    </HomeMotionConfig>
  );
}

export function EmployerHeroSection({
  eyebrow,
  titleLine1,
  titleAccent,
  leads,
  anchorLabel,
  anchorHref,
  trustNote,
  widget,
  reverseDesktop = false,
  gridClass = "lg:grid-cols-[1.02fr_0.98fr]",
}: {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  leads: ReactNode[];
  anchorLabel: string;
  anchorHref: string;
  trustNote: string;
  widget: ReactNode;
  reverseDesktop?: boolean;
  gridClass?: string;
}) {
  const copyCol = (
    <Reveal immediate y={14}>
      <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
        {eyebrow}
      </span>
      <h1 className="text-h1 font-extrabold leading-[1.06] tracking-tight text-[#1B1C17]">
        {titleLine1}
        <span className="block text-[#0668E1]">{titleAccent}</span>
      </h1>
      <div className="mt-4 max-w-[580px] space-y-3 text-base font-medium leading-relaxed text-[#525252]">
        {leads.map((node, i) => (
          <div key={i}>{node}</div>
        ))}
      </div>
      <div className="mt-[clamp(20px,calc(28/1920*100vw),28px)] flex flex-col items-stretch gap-3 sm:max-w-[360px]">
        <GradientButton
          text="Create an Employer Account"
          link={EMPLOYER_REGISTER_URL}
          className="w-full"
        />
        <GradientButton
          text={anchorLabel}
          link={anchorHref}
          variant="outline"
          className="w-full"
        />
      </div>
      <small className="mt-3 block text-lg font-medium text-[#727272]">
        {trustNote}
      </small>
    </Reveal>
  );

  const widgetCol = (
    <Reveal immediate delay={0.12} y={14} className="min-w-0">
      {widget}
    </Reveal>
  );

  return (
    <section className="w-full border-b border-white bg-white py-[clamp(44px,calc(84/1920*100vw),84px)]">
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div
          className={`grid grid-cols-1 items-start gap-[clamp(24px,calc(52/1920*100vw),52px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] ${gridClass}`}
        >
          {reverseDesktop ? (
            <>
              <div className="order-2 lg:order-2">{copyCol}</div>
              <div className="order-1 min-w-0 lg:order-1">{widgetCol}</div>
            </>
          ) : (
            <>
              {copyCol}
              {widgetCol}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function EmployerWidgetFrame({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: ReactNode;
}) {
  return (
    <aside className="relative mt-10 overflow-hidden rounded-lg border border-[#B2D0F6] bg-white shadow-web-medium lg:mt-0">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 pt-3.5 pb-1">
        <strong className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
          {title}
        </strong>
        <small className="rounded-sm bg-[#EEF6FF] px-3 py-1 text-sm font-bold text-[#0668E1]">
          {badge}
        </small>
      </div>
      <div className="p-[clamp(12px,calc(18/1920*100vw),18px)]">{children}</div>
    </aside>
  );
}

export function EmployerChallengeSplit({
  eyebrow,
  title,
  lead,
  body,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  body: ReactNode;
}) {
  return (
    <section className="w-full bg-[#F2F8FF] py-[clamp(56px,calc(112/1920*100vw),112px)]">
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="grid grid-cols-1 items-center gap-lg px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              {eyebrow}
            </span>
            <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
              {splitDotLines(title, true)}
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className="space-y-3 text-xl font-medium leading-relaxed text-[#525252]"
          >
            <p className="font-bold text-[#1B1C17]">{lead}</p>
            <div>{body}</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function EmployerChallengeCards({
  eyebrow,
  title,
  lead,
  cards,
  bridge,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  cards: { tag: string; title: string; copy: string }[];
  bridge: string;
}) {
  return (
    <section className="w-full bg-[#F2F8FF] py-[clamp(56px,calc(112/1920*100vw),112px)]">
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          <Reveal className="w-full">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              {eyebrow}
            </span>
            <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
              {splitDotLines(title, true)}
            </h2>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
              {lead}
            </p>
          </Reveal>

          <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md md:grid-cols-3">
            {cards.map((card, i) => (
              <Reveal key={card.tag} delay={i * 0.08} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                  <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {card.tag.replace(/^\d+\s*·\s*/, "")}
                  </span>
                  <h3 className="exo-2 mt-2 text-h5 font-extrabold leading-snug text-[#1B1C17]">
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
              {bridge}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EmployerStepsSection({
  id = "how",
  eyebrow,
  title,
  lead,
  steps,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  steps: { tag: string; title: string; copy: string }[];
}) {
  const colsClass =
    steps.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";

  return (
    <section
      id={id}
      className="scroll-mt-24 w-full bg-white py-[clamp(36px,calc(76/1920*100vw),76px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          <Reveal className="w-full">
            <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              {eyebrow}
            </span>
            <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
              {accentLastSentence(title)}
            </h2>
            {lead && (
              <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                {lead}
              </p>
            )}
          </Reveal>

          <div
            className={`mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md ${colsClass}`}
          >
            {steps.map((step, i) => (
              <Reveal key={step.tag} delay={i * 0.08} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                  <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    {step.tag.replace(/^\d+\s*·\s*/, "")}
                  </p>
                  <h3 className="exo-2 mt-2 text-h5 font-extrabold leading-snug text-[#1B1C17]">
                    {(() => {
                      const parts = step.title.split(
                        /(?<=\.)\s+(?=[^.]+\.?$)/
                      );
                      return parts.length === 2 ? (
                        <>
                          <span className="block">{parts[0]}</span>
                          <span className="block">{parts[1]}</span>
                        </>
                      ) : (
                        step.title
                      );
                    })()}
                  </h3>
                  <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                    {step.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export interface AccordionItemData {
  tag: string;
  question: string;
  pill?: string;
  leftLabel: string;
  leftCopy: string;
  rightLabel: string;
  rightCopy: string;
  recommendationTitle?: string;
  recommendationCopy?: string;
  scopeLabel?: string;
  scopeCopy?: string;
}

export function EmployerAccordionList({
  items,
  defaultOpenIndex = 0,
}: {
  items: AccordionItemData[];
  defaultOpenIndex?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="mt-6 grid gap-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-md border border-[#DEEDFF] bg-white shadow-web-mini transition-shadow hover:shadow-web-medium"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer flex-col items-stretch gap-3 px-5 py-4 text-left sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {item.tag}
                </span>
                <strong className="exo-2 mt-0.5 block text-h5 font-extrabold text-[#1B1C17]">
                  {item.question}
                </strong>
              </div>
              <div className="flex w-full shrink-0 items-center justify-between gap-2.5 sm:w-auto sm:justify-start">
                {item.pill && (
                  <span className="rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-3 py-1 text-lg font-bold text-[#0668E1]">
                    {item.pill}
                  </span>
                )}
                <ChevronDown
                  className={`ml-auto size-5 shrink-0 text-[#0668E1] transition-transform duration-200 sm:ml-0 ${isOpen ? "rotate-180" : ""
                    }`}
                  aria-hidden="true"
                />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#DEEDFF] px-5 py-5">
                    <div className="grid grid-cols-1 gap-3.5">
                      <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-4">
                        <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                          {item.leftLabel}
                        </span>
                        <p className="mt-1.5 text-xl font-medium leading-relaxed text-[#303030]">
                          {item.leftCopy}
                        </p>
                      </div>
                      <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-4">
                        <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                          {item.rightLabel}
                        </span>
                        <p className="mt-1.5 text-xl font-medium leading-relaxed text-[#303030]">
                          {item.rightCopy}
                        </p>
                      </div>
                    </div>

                    {item.recommendationCopy && (
                      <div className="mt-3.5 rounded-r-sm border-l-[2px] border-[#0668E1] bg-[#EEF6FF] px-4 py-3">
                        <strong className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                          {item.recommendationTitle || "What you can do"}
                        </strong>
                        <p className="mt-1.5 text-xl font-medium leading-relaxed text-[#303030]">
                          {item.recommendationCopy}
                        </p>
                      </div>
                    )}

                    {item.scopeCopy && (
                      <p className="mt-3 text-lg font-medium text-[#727272]">
                        <strong className="font-bold text-[#303030]">
                          {item.scopeLabel || "Conditions considered:"}
                        </strong>{" "}
                        {item.scopeCopy}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function EmployerMidCta({
  headline,
  subtext,
}: {
  headline: string;
  subtext: string;
}) {
  return (
    <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-md border border-[#B2D0F6] bg-white p-[clamp(18px,calc(28/1920*100vw),28px)] shadow-web-mini md:flex-row md:items-center">
      <div>
        <p className="text-h5 font-extrabold leading-snug text-[#1B1C17]">
          {headline}
        </p>
        <span className="mt-1 block text-xl font-medium text-[#525252]">
          {subtext}
        </span>
      </div>
      <GradientButton
        text="Create an Employer Account"
        link={EMPLOYER_REGISTER_URL}
        className="w-full shrink-0 md:w-fit"
      />
    </div>
  );
}

export function EmployerSuiteBar({
  activeKey,
}: {
  activeKey: EmployerSolutionKey;
}) {
  return (
    <section
      aria-label="Employer Alignment System solutions"
      className="w-full border-t border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(36px,calc(64/1920*100vw),64px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="mb-sm inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Connect EC® · Employer Alignment System
              </span>
              <h3 className="exo-2 mt-1 text-h2 font-extrabold text-[#1B1C17]">
                Seven connected solutions across your hiring lifecycle
              </h3>
            </div>
            <Link
              href="/employer-alignment-system"
              className="inline-flex shrink-0 items-center gap-1.5 text-base font-bold text-[#0668E1] hover:underline"
            >
              <span>Explore full system overview</span>
              <ArrowRight className="size-4.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-md sm:grid-cols-2 xl:grid-cols-4">
            {EMPLOYER_SUITE_ITEMS.map((item) => {
              const isCurrent = item.key === activeKey;
              return (
                <Link
                  key={item.key}
                  href={item.href}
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
                    {item.tag.replace(/^·\s*/, "")}
                  </small>
                  <strong className="exo-2 mt-2 text-h5 font-extrabold">
                    {item.title}
                  </strong>
                  <span
                    className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-lg font-bold transition-colors ${isCurrent
                      ? "text-white"
                      : "text-[#1B1C17] group-hover:text-[#0668E1]"
                      }`}
                  >
                    <span>
                      {isCurrent ? "Current Solution" : "Explore solution"}
                    </span>
                    <ArrowRight
                      className={`size-4 shrink-0 transition-colors ${isCurrent
                        ? "text-white"
                        : "text-[#1B1C17] group-hover:text-[#0668E1]"
                        }`}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EmployerClosingSection({
  eyebrow,
  title,
  copy,
  principle,
  secondaryLabel = "Explore the Employer Alignment System",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  principle: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="closing-cta-bg w-full border-t border-[#DEEDFF] py-[clamp(44px,calc(84/1920*100vw),84px)] text-center text-[#1B1C17]">
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <Reveal className="w-full px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          <span className="mb-md inline-block rounded-full bg-white px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
            {eyebrow}
          </span>
          <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
            {accentClosingTitle(title)}
          </h2>
          <p className="mx-auto mt-3 max-w-[720px] text-base font-medium leading-relaxed text-[#303030]">
            {copy}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto my-6 h-px w-[min(560px,85%)] bg-[#B2D0F6]"
          />

          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
            {principle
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
              text="Create an Employer Account"
              link={EMPLOYER_REGISTER_URL}
              variant="primary"
              className="w-full sm:w-fit"
            />
            <GradientButton
              text={secondaryLabel}
              link="/employer-alignment-system"
              variant="outline"
              className="w-full bg-white/35 hover:bg-white/70 sm:w-fit"
            />
          </div>

          <small className="mt-4 block text-lg font-medium text-[#1B1C17]">
            Free account registration · Feature access depends on your plan.
          </small>
        </Reveal>
      </div>
    </section>
  );
}
