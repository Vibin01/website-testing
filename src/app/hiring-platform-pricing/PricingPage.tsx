"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
} from "lucide-react";
import { HomeMotionConfig, Reveal } from "@/app/home/MotionReveal";
import { GradientButton } from "@/components/common/Button/GradientButton";
import QuoteDialogModal from "./RequestForQuoteDialogBox";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EMPLOYER_REGISTER_URL = "https://employer.connectec.app/register";

const LADDER_ROWS = [
  {
    num: "01",
    name: "Visibility",
    desc: "Establish your hiring foundation",
    tag: "SEE",
  },
  {
    num: "02",
    name: "Diagnosis",
    desc: "Understand patterns and pressure",
    tag: "UNDERSTAND",
  },
  {
    num: "03",
    name: "Alignment",
    desc: "Expand intervention visibility",
    tag: "ACT",
    highlighted: true,
  },
];

const PLANS = [
  {
    id: "visibility",
    tier: "Tier 01 · See",
    name: "Visibility",
    price: "Free Forever",
    priceSub: "Employer workspace",
    purpose:
      "Establish the hiring foundation and recognize where friction begins.",
    label: "Included capabilities",
    items: [
      "Job posting, recruiter and panel management",
      "Easy Scheduler and Easy Predictor",
      "Easy Evaluator and system templates",
      "Easy Facilitator · DOC Vault",
    ],
    windowPct: "10%",
    ctaText: "Start Free",
    ctaHref: EMPLOYER_REGISTER_URL,
    note: "An entry point to the connected hiring system.",
    pro: false,
  },
  {
    id: "diagnosis",
    tier: "Tier 02 · Understand",
    name: "Diagnosis",
    price: "Custom Pricing",
    priceSub: "Contact us for plan details",
    purpose:
      "Understand the conditions driving hiring delays, pressure and drop-offs.",
    label: "Everything in Visibility, plus",
    items: [
      "Easy Explorer · hiring patterns and performance",
      "Easy Role Tracker · active and stalled positions",
      "Expanded Easy Predictor visibility",
      "Easy Facilitator · DOC + PIX Vaults",
    ],
    windowPct: "20%",
    ctaText: "Talk to Us",
    quoteTier: "2",
    note: "For teams ready to diagnose what is changing.",
    pro: false,
  },
  {
    id: "alignment",
    tier: "Tier 03 · Act",
    name: "Alignment",
    price: "Custom Pricing",
    priceSub: "Contact us for plan details",
    purpose:
      "Bring planning, diagnosis and expanded intervention visibility together.",
    label: "Everything in Diagnosis, plus",
    items: [
      "Easy Calibrator · hiring target planning",
      "Easy Navigator · diagnose alignment conditions",
      "Extended Easy Predictor visibility",
      "Easy Facilitator · DOC + PIX + VID Vaults",
      "Customized communication templates",
    ],
    windowPct: "40%",
    ctaText: "Discuss Alignment",
    quoteTier: "3",
    note: "For teams managing more complex hiring conditions.",
    pro: true,
  },
];

const COMPARISON_GROUPS = [
  {
    category: "Hiring foundation",
    rows: [
      ["Job posting & recruiter management", "✓", "✓", "✓"],
      ["Panel management", "✓", "✓", "✓"],
      ["Easy Scheduler", "✓", "✓", "✓"],
      ["Easy Predictor", "✓", "✓", "✓"],
      ["Easy Evaluator", "✓", "✓", "✓"],
      ["System communication templates", "✓", "✓", "✓"],
    ],
  },
  {
    category: "Diagnosis & planning",
    rows: [
      ["Easy Explorer", "—", "✓", "✓"],
      ["Easy Role Tracker", "—", "✓", "✓"],
      ["Easy Calibrator", "—", "—", "✓"],
      ["Easy Navigator", "—", "—", "✓"],
    ],
  },
  {
    category: "Predictive visibility & engagement",
    rows: [
      ["Interview intervention window", "10%", "20%", "40%"],
      ["Offer-to-join intervention window", "10%", "20%", "40%"],
      ["Facilitator DOC Vault", "✓", "✓", "✓"],
      ["Facilitator PIX Vault", "—", "✓", "✓"],
      ["Facilitator VID Vault", "—", "—", "✓"],
      ["Customized templates", "—", "—", "✓"],
    ],
  },
];

const PREDICTOR_STEPS = [
  {
    num: "01",
    strong: "Interview window:",
    text: "measured from interview confirmation to the scheduled interview.",
  },
  {
    num: "02",
    strong: "Offer-to-join window:",
    text: "measured from offer release to the planned joining outcome.",
  },
  {
    num: "03",
    strong: "Recruiter action:",
    text: "signals create opportunities to follow up; outcomes are never guaranteed.",
  },
];

const AUDIENCES = [
  {
    role: "Employers",
    icon: "employer" as const,
    copy: "Set hiring direction, manage positions and access broader organizational diagnosis and predictive visibility as needed.",
    price: "Free workspace + optional paid tiers",
  },
  {
    role: "Recruiters",
    icon: "recruiter" as const,
    copy: "Coordinate interviews, evaluate candidate progress, recognize participation signals and maintain communication.",
    price: "Free app access",
  },
  {
    role: "Candidates",
    icon: "candidate" as const,
    copy: "Respond to interviews, review available insights and feedback, evaluate offers and stay connected through joining.",
    price: "Free app access",
  },
];

const FAQS = [
  {
    q: "Is the Visibility tier free?",
    a: "Yes. Visibility is the Free Forever employer tier. It includes the hiring foundation, Easy Scheduler, Easy Predictor with the foundational intervention window, Easy Evaluator, system templates and the Facilitator DOC Vault.",
  },
  {
    q: "Are recruiters and candidates charged to use Connect EC?",
    a: "No. Connect EC app access for recruiters and candidates is free. The Visibility, Diagnosis and Alignment tiers relate to the employer organization workspace.",
  },
  {
    q: "Is Easy Predictor included in all three tiers?",
    a: "Yes. The same Easy Predictor capability is available in every employer workspace. Predictive visibility varies by tier: 10% for Visibility, 20% for Diagnosis and 40% for Alignment.",
  },
  {
    q: "Is Easy Scheduler limited by employer plan?",
    a: "No. Easy Scheduler is open to all, independently of the employer's subscription tier.",
  },
  {
    q: "Does a larger intervention window guarantee an interview or joining outcome?",
    a: "No. An expanded window provides earlier predictive visibility and potentially more time for recruiter follow-up. Candidate intent, circumstances and final attendance or joining remain subject to change.",
  },
  {
    q: "How much do Diagnosis and Alignment cost?",
    a: "Both are currently offered with custom pricing. Contact the Connect EC team to discuss the appropriate plan and commercial terms for your organization.",
  },
  {
    q: "Can an organization start free and consider a paid plan later?",
    a: "Yes. The pricing structure is designed to begin with Visibility and support discussion of Diagnosis or Alignment as organizational needs expand. Contact the team for upgrade arrangements and terms.",
  },
];

function formatHours(value: number, pct: number) {
  const result = (value * pct) / 100;
  return `${Number.isInteger(result) ? result : result.toFixed(1)} hours`;
}

export default function PricingPage() {
  const [hours, setHours] = useState(24);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteTier, setQuoteTier] = useState("2");
  const [quoteHeading, setQuoteHeading] = useState(
    "Discuss Employer Alignment Plans"
  );

  const openQuoteModal = (tier: string, heading: string) => {
    setQuoteTier(tier);
    setQuoteHeading(heading);
    setQuoteOpen(true);
  };

  return (
    <HomeMotionConfig>
      <main className="overflow-x-clip bg-white text-[#1B1C17]">
        {/* Section 1: Hero */}
        <section className="w-full border-b border-white bg-white py-[clamp(44px,calc(84/1920*100vw),84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-start gap-[clamp(24px,calc(56/1920*100vw),56px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.06fr_0.94fr]">
              <Reveal immediate y={14}>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Connect EC® · Employer Plans
                </span>
                <h1 className="text-h1 font-extrabold leading-[1.06] tracking-tight text-[#1B1C17]">
                  Start with Visibility.
                  <span className="block text-[#0668E1]">
                    Advance with Alignment.
                  </span>
                </h1>
                <p className="mt-4 max-w-[580px] text-base font-medium leading-relaxed text-[#525252]">
                  One connected hiring system. Three levels of visibility,
                  diagnosis and intervention—designed to support your organization
                  as hiring complexity grows.
                </p>

                <div className="mt-[clamp(20px,calc(28/1920*100vw),28px)] flex w-full flex-col gap-3 sm:max-w-[320px]">
                  <GradientButton
                    text="Explore Plans"
                    link="#plans"
                    className="w-full"
                  />
                  <GradientButton
                    text="Compare Capabilities"
                    link="#compare"
                    variant="outline"
                    className="w-full"
                  />
                </div>

                <small className="mt-3 block text-lg font-medium text-[#727272]">
                  Free employer workspace · Free access for recruiters and
                  candidates
                </small>
              </Reveal>

              {/* Right Progression Card: Home Clean White Container */}
              <Reveal immediate delay={0.12} y={14} className="min-w-0">
                <aside
                  aria-label="Three connected employer pricing levels"
                  className="rounded-lg border border-[#B2D0F6] bg-white p-[clamp(20px,calc(30/1920*100vw),30px)] text-[#1B1C17] shadow-web-medium"
                >
                  <div className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    THE CONNECT EC PROGRESSION
                  </div>
                  <div className="exo-2 mt-1.5 text-h5 font-extrabold text-[#1B1C17]">
                    See. Understand. Act.
                  </div>
                  <p className="mt-1.5 text-xl font-medium text-[#525252]">
                    Choose the level of organizational insight that fits your
                    hiring needs.
                  </p>

                  <div className="mt-5 grid gap-2.5">
                    {LADDER_ROWS.map((row) => (
                      <div
                        key={row.num}
                        className={`flex items-center justify-between gap-3 rounded-md border px-4 py-3 text-[#1B1C17] ${row.highlighted
                          ? "border-[#0668E1] bg-[#0668E11A]"
                          : "border-[0.5px] border-[#DEEDFF] bg-white"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex size-9 shrink-0 items-center justify-center rounded-sm text-lg font-extrabold ${row.highlighted
                              ? "bg-[#0668E1] text-white"
                              : "bg-[#E5F1FF] text-[#0668E1]"
                              }`}
                          >
                            {row.num}
                          </span>
                          <div>
                            <strong className="block text-xl font-bold text-[#1B1C17]">
                              {row.name}
                            </strong>
                            <small className="block text-lg font-medium text-[#525252]">
                              {row.desc}
                            </small>
                          </div>
                        </div>
                        <span className="text-lg font-bold uppercase tracking-wider text-[#0668E1]">
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2.5 border-t border-[#DEEDFF] pt-3.5 text-lg font-medium text-[#727272]">
                    <span
                      className="text-h4 leading-none text-[#0668E1]"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                    <span>
                      Easy Scheduler is open to all. Every employer tier includes
                      Easy Predictor.
                    </span>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 2: 3 Employer Subscription Plans */}
        <section
          id="plans"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-white py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="text-center">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Employer subscription plans
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Choose What Your Organization Needs to See Next.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Start free. Add operational diagnosis and expanded predictive
                  visibility when your hiring requirements grow.
                </p>
              </Reveal>

              <div className="mt-[clamp(24px,calc(36/1920*100vw),36px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {PLANS.map((plan, i) => (
                  <Reveal key={plan.id} delay={i * 0.08} className="h-full">
                    <article
                      className={`relative flex h-full flex-col overflow-hidden rounded-md border p-[clamp(20px,calc(30/1920*100vw),30px)] ${plan.pro
                        ? "border-[#0668E1] bg-[#0668E1] text-white shadow-web-medium"
                        : "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini"
                        }`}
                    >
                      <span
                        className={`text-lg font-bold uppercase tracking-widest ${plan.pro ? "text-[#E5F1FF]" : "text-[#0668E1]"
                          }`}
                      >
                        {plan.tier}
                      </span>
                      <h3 className="exo-2 mt-1.5 text-h3 font-extrabold">
                        {plan.name}
                      </h3>

                      <div className="mt-3">
                        <span className="exo-2 block text-h5 font-extrabold">
                          {plan.price}
                        </span>
                        <small
                          className={`block text-lg font-medium ${plan.pro ? "text-white" : "text-[#727272]"
                            }`}
                        >
                          {plan.priceSub}
                        </small>
                      </div>

                      <p
                        className={`mt-3 text-xl font-medium leading-relaxed ${plan.pro ? "text-white" : "text-[#525252]"
                          }`}
                      >
                        {plan.purpose}
                      </p>

                      <hr
                        className={`my-5 border-t ${plan.pro ? "border-white/25" : "border-[#DEEDFF]"
                          }`}
                      />

                      <p
                        className={`text-lg font-bold uppercase tracking-widest ${plan.pro ? "text-white" : "text-[#0668E1]"
                          }`}
                      >
                        {plan.label}
                      </p>

                      <ul className="mt-3 space-y-2.5">
                        {plan.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-lg font-medium leading-snug"
                          >
                            <img
                              src={
                                plan.pro
                                  ? "/icons/tick-white-icon.svg"
                                  : "/icons/tick-gradient-icon.svg"
                              }
                              alt=""
                              aria-hidden="true"
                              className="mt-0.5 size-5 shrink-0 object-contain"
                            />
                            <span
                              className={
                                plan.pro ? "text-white" : "text-[#303030]"
                              }
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div
                        className={`mt-5 flex items-center justify-between gap-3 rounded-md border px-4 py-3 ${plan.pro
                          ? "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini"
                          : "border-[#DEEDFF] bg-[#F2F8FF]"
                          }`}
                      >
                        <span className="text-lg font-semibold leading-tight text-[#303030]">
                          Interview & offer-to-join
                          <br />
                          intervention visibility
                        </span>
                        <strong className="exo-2 text-h4 font-extrabold text-[#0668E1]">
                          {plan.windowPct}
                        </strong>
                      </div>

                      <div className="mt-auto pt-6">
                        {plan.ctaHref ? (
                          <GradientButton
                            text={plan.ctaText}
                            link={plan.ctaHref}
                            className="w-full"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              openQuoteModal(
                                plan.quoteTier || "2",
                                `${plan.name} Tier — Custom Pricing`
                              )
                            }
                            className={`inline-flex min-h-btn-h w-full cursor-pointer items-center justify-center gap-2 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border-[2px] px-5 py-2 text-xl font-bold transition-all ${plan.pro
                              ? "border-white bg-white text-[#0668E1] hover:bg-[#F2F8FF]"
                              : "border-[#0668E1] bg-white text-[#0668E1] hover:bg-[#EEF6FF]"
                              }`}
                          >
                            <span>{plan.ctaText}</span>
                            <ArrowRight
                              className="size-iconsize-sm shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        )}
                        <p
                          className={`mt-2.5 text-center text-lg font-medium ${plan.pro ? "text-white" : "text-[#727272]"
                            }`}
                        >
                          {plan.note}
                        </p>
                      </div>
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
                  <strong className="font-bold text-[#1B1C17]">
                    One system, shared essentials.
                  </strong>{" "}
                  Easy Scheduler is open to all users. Easy Predictor is
                  available in every employer workspace; the subscription
                  determines its predictive visibility. Recruiter and candidate
                  app access remains free.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Capabilities Comparison Table */}
        <section
          id="compare"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Capabilities by tier
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Compare What Changes as You Advance.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Each tier includes the capabilities beneath it. The higher
                  plans expand diagnosis and intervention visibility rather than
                  requiring a different platform.
                </p>
              </Reveal>

              <div
                role="region"
                aria-label="Scrollable pricing comparison"
                tabIndex={0}
                className="mt-6 overflow-x-auto rounded-md border border-[#B2D0F6] bg-white shadow-web-mini"
              >
                <table className="w-full table-fixed border-collapse text-left md:min-w-[660px] md:table-auto">
                  <thead>
                    <tr className="bg-white">
                      <th
                        scope="col"
                        className="w-[37%] border-b border-[#DEEDFF] px-2 py-3 text-base font-extrabold text-[#1B1C17] md:w-auto md:px-5 md:py-4 md:text-h5"
                      >
                        Capability
                      </th>
                      <th
                        scope="col"
                        className="w-[21%] border-b border-[#DEEDFF] px-1 py-3 text-center text-sm font-extrabold text-[#1B1C17] md:w-auto md:px-5 md:py-4 md:text-h5"
                      >
                        Visibility
                        <small className="block text-xs font-bold text-[#0668E1] md:text-xl">
                          Free
                        </small>
                      </th>
                      <th
                        scope="col"
                        className="w-[21%] border-b border-[#DEEDFF] px-1 py-3 text-center text-sm font-extrabold text-[#1B1C17] md:w-auto md:px-5 md:py-4 md:text-h5"
                      >
                        Diagnosis
                        <small className="block text-xs font-bold text-[#0668E1] md:text-xl">
                          Custom
                        </small>
                      </th>
                      <th
                        scope="col"
                        className="w-[21%] border-b border-white/35 bg-[#0668E1] px-1 py-3 text-center text-sm font-extrabold text-white md:w-auto md:px-5 md:py-4 md:text-h5"
                      >
                        Alignment
                        <small className="block text-xs font-bold text-white md:text-xl">
                          Custom
                        </small>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_GROUPS.map((group) => (
                      <FragmentGroup key={group.category} group={group} />
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-lg font-medium text-[#727272]">
                <img
                  src="/icons/tick-gradient-icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="mr-1.5 inline-block size-4 align-[-2px] object-contain"
                />
                Included · — Not included in that tier. Pricing and commercial
                terms for paid plans are provided on request.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Easy Predictor & Interactive Window Calculator */}
        <section
          id="predictor"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-white py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-lg px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal>
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Easy Predictor · All Employer Tiers
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                  One Predictor.{" "}
                  <span className="text-[#0668E1]">
                    Three Levels of Visibility.
                  </span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Every employer workspace includes Easy Predictor. Higher tiers
                  expand the portion of the defined interview and offer-to-join
                  windows available for predictive visibility and timely
                  follow-up.
                </p>

                <div className="mt-5 grid gap-3">
                  {PREDICTOR_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="flex items-start gap-3.5 rounded-md border border-[#DEEDFF] bg-[#F2F8FF] px-4 py-3.5"
                    >
                      <b className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-[#0668E1] text-lg font-extrabold text-white">
                        {step.num}
                      </b>
                      <span className="text-xl font-medium leading-relaxed text-[#525252]">
                        <strong className="font-bold text-[#1B1C17]">
                          {step.strong}
                        </strong>{" "}
                        {step.text}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="relative overflow-hidden rounded-md border border-[#B2D0F6] bg-white p-[clamp(20px,calc(30/1920*100vw),30px)] shadow-web-medium">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEEDFF] pb-3">
                    <b className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                      Explore an intervention window
                    </b>
                    <small className="text-lg font-bold text-[#0668E1]">
                      Illustrative example
                    </small>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="hours"
                        className="text-xl font-bold text-[#1B1C17]"
                      >
                        Time until scheduled interview
                      </label>
                      <output
                        id="hour-output"
                        htmlFor="hours"
                        className="text-lg font-extrabold text-[#0668E1]"
                      >
                        {hours} hours
                      </output>
                    </div>
                    <input
                      id="hours"
                      type="range"
                      min={6}
                      max={72}
                      step={6}
                      value={hours}
                      onChange={(e) => setHours(Number(e.target.value))}
                      aria-label="Hours between interview confirmation and interview"
                      className="mt-3 h-2 w-full cursor-pointer accent-[#0668E1]"
                    />
                  </div>

                  <div className="mt-5 space-y-3.5">
                    {[
                      { label: "Visibility · 10%", pct: 10 },
                      { label: "Diagnosis · 20%", pct: 20 },
                      { label: "Alignment · 40%", pct: 40 },
                    ].map((row) => (
                      <div
                        key={row.pct}
                        className="rounded-md border border-[#DEEDFF] bg-white p-3.5"
                      >
                        <div className="flex items-center justify-between text-lg font-bold">
                          <span className="text-[#1B1C17]">{row.label}</span>
                          <output className="text-[#0668E1]">
                            {formatHours(hours, row.pct)}
                          </output>
                        </div>
                        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#EEF6FF]">
                          <div
                            className="h-full rounded-full bg-[#0668E1] transition-all duration-200"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 text-lg font-medium leading-relaxed text-[#727272]">
                    Calculated as the selected duration × plan percentage. This
                    is a simplified illustration of the published
                    intervention-window percentages—not a guarantee that risk
                    will be detected at a particular time or that follow-up will
                    prevent a no-show.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 5: Who Pays for Connect EC */}
        <section
          id="access"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="text-center">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Who pays for Connect EC?
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  One Connected Journey.{" "}
                  <span className="text-[#0668E1]">
                    Different Access Needs.
                  </span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Employer subscriptions expand organizational capabilities.
                  Recruiters and candidates use the app for free.
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {AUDIENCES.map((aud, i) => (
                  <Reveal key={aud.role} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col items-center overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(20px,calc(28/1920*100vw),28px)] text-center shadow-web-mini">
                      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#B2D0F6] bg-[#EEF6FF] p-0.5">
                        {aud.icon === "employer" && (
                          <img
                            src="/icons/employer-round-icon.svg"
                            alt=""
                            aria-hidden="true"
                            className="size-full rounded-full object-contain"
                          />
                        )}
                        {aud.icon === "recruiter" && (
                          <img
                            src="/icons/recruiters-round-icon.svg"
                            alt=""
                            aria-hidden="true"
                            className="size-full rounded-full object-contain"
                          />
                        )}
                        {aud.icon === "candidate" && (
                          <img
                            src="/icons/candidate-round-icon.svg"
                            alt=""
                            aria-hidden="true"
                            className="size-full rounded-full object-contain"
                          />
                        )}
                      </div>
                      <h3 className="exo-2 mt-4 text-h5 font-extrabold text-[#1B1C17]">
                        {aud.role}
                      </h3>
                      <p className="mt-2.5 mb-5 text-xl font-medium leading-relaxed text-[#525252]">
                        {aud.copy}
                      </p>
                      <div className="mt-auto text-lg font-bold text-[#0668E1]">
                        {aud.price}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Pricing FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="mx-auto max-w-[1100px] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="text-center">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  Pricing questions
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Clarity Before You Choose.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Quick answers to common questions about plans, access and
                  predictive visibility.
                </p>
              </Reveal>

              <div className="mt-8 grid gap-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-md border border-[#DEEDFF] bg-white shadow-web-mini"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-xl font-bold text-[#1B1C17]"
                      >
                        <span>{item.q}</span>
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] text-[#0668E1]">
                          {isOpen ? (
                            <Minus className="size-4" aria-hidden="true" />
                          ) : (
                            <Plus className="size-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-[#DEEDFF] bg-white px-5 py-4 text-xl font-medium leading-relaxed text-[#525252]">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Closing CTA Banner */}
        <section className="closing-cta-bg w-full border-t border-[#DEEDFF] py-[clamp(44px,calc(84/1920*100vw),84px)] text-center text-[#1B1C17]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <Reveal className="w-full px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <span className="mb-md inline-block rounded-full bg-white px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Connect EC® · The Hiring Alignment System™
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17] text-balance">
                Begin with Visibility. Build Toward Alignment.
              </h2>
              <p className="mx-auto mt-3 max-w-[780px] text-base font-medium leading-relaxed text-[#303030]">
                Start with a connected hiring foundation. Expand diagnosis and
                predictive visibility when the next level of hiring complexity
                calls for it.
              </p>

              <div
                aria-hidden="true"
                className="mx-auto my-6 h-px w-[min(560px,85%)] bg-[#B2D0F6]"
              />

              <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
                <GradientButton
                  text="Start Free"
                  link={EMPLOYER_REGISTER_URL}
                  variant="primary"
                  className="h-btn-h w-full sm:w-[320px]"
                />
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      "",
                      "Discuss Your Hiring Alignment Requirements"
                    )
                  }
                  className="inline-flex h-btn-h w-full cursor-pointer items-center justify-center gap-2 rounded-sm border-[2px] border-[#0668E1] bg-white/35 px-[clamp(14px,calc(28/1920*100vw),28px)] py-2 text-xl font-bold text-[#0668E1] transition-[color,background-color,border-color,box-shadow] duration-200 hover:bg-white/70 hover:shadow-[0_8px_25px_rgba(0,117,255,0.35)] sm:w-[320px]"
                >
                  <span>Discuss Your Requirements</span>
                  <ArrowRight
                    className="size-iconsize-sm shrink-0"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <small className="mt-4 block text-lg font-medium text-[#1B1C17]">
                Recruiter and candidate access remains free.
              </small>
            </Reveal>
          </div>
        </section>

        <QuoteDialogModal
          open={quoteOpen}
          onOpenChange={setQuoteOpen}
          defaultTier={quoteTier}
          heading={quoteHeading}
        />
      </main>
    </HomeMotionConfig>
  );
}

function FragmentGroup({
  group,
}: {
  group: (typeof COMPARISON_GROUPS)[number];
}) {
  return (
    <>
      <tr className="bg-white">
        <th
          colSpan={3}
          scope="rowgroup"
          className="border-t border-[#DEEDFF] px-2 py-2.5 text-sm font-bold uppercase tracking-widest text-[#0668E1] md:px-5 md:py-3.5 md:text-xl"
        >
          {group.category}
        </th>
        <td aria-hidden="true" className="border-t border-[#0668E1] bg-[#0668E1]" />
      </tr>
      {group.rows.map(([cap, v, d, a]) => (
        <tr key={cap}>
          <th
            scope="row"
            className="break-words border-t border-[#DEEDFF] px-2 py-3 text-sm font-semibold text-[#1B1C17] md:px-5 md:py-4 md:text-xl"
          >
            {cap}
          </th>
          <td className="border-t border-[#DEEDFF] px-1 py-3 text-center text-sm font-bold text-[#0668E1] md:px-5 md:py-4 md:text-xl">
            {v === "✓" ? (
              <img
                src="/icons/tick-gradient-icon.svg"
                alt="Included"
                className="mx-auto size-4 object-contain md:size-5.5"
              />
            ) : (
              <span className={v === "—" ? "text-[#94A3B8]" : undefined}>
                {v}
              </span>
            )}
          </td>
          <td className="border-t border-[#DEEDFF] px-1 py-3 text-center text-sm font-bold text-[#0668E1] md:px-5 md:py-4 md:text-xl">
            {d === "✓" ? (
              <img
                src="/icons/tick-gradient-icon.svg"
                alt="Included"
                className="mx-auto size-4 object-contain md:size-5.5"
              />
            ) : (
              <span className={d === "—" ? "text-[#94A3B8]" : undefined}>
                {d}
              </span>
            )}
          </td>
          <td className="border-t border-[#0668E1] bg-[#0668E1] px-1 py-3 text-center text-sm font-extrabold text-white md:px-5 md:py-4 md:text-xl">
            {a === "✓" ? (
              <img
                src="/icons/tick-white-icon.svg"
                alt="Included"
                className="mx-auto size-4 object-contain md:size-5.5"
              />
            ) : (
              <span className={a === "—" ? "text-white/70" : undefined}>
                {a}
              </span>
            )}
          </td>
        </tr>
      ))}
    </>
  );
}
