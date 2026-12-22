"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Compass,
  Minus,
  Plus,
  Users,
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
        <section className="w-full border-b border-[#DEEDFF] bg-[radial-gradient(circle_at_88%_16%,rgba(6,104,225,0.08)_0%,transparent_44%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_100%)] py-[clamp(44px,6.5vw,84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-[clamp(24px,4.5vw,56px)] px-[clamp(16px,5vw,64px)] lg:grid-cols-[1.06fr_0.94fr]">
              <Reveal immediate y={14}>
                <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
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

                <div className="mt-[clamp(20px,3vw,28px)] flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <GradientButton
                    text="Explore Plans"
                    link="#plans"
                    className="w-full sm:w-fit"
                  />
                  <GradientButton
                    text="Compare Capabilities"
                    link="#compare"
                    variant="outline"
                    className="w-full sm:w-fit"
                  />
                </div>

                <p className="mt-3 text-xl font-medium text-[#727272]">
                  Free employer workspace · Free access for recruiters and
                  candidates
                </p>
              </Reveal>

              {/* Right Progression Card: Home Cobalt Radial */}
              <Reveal immediate delay={0.12} y={14} className="min-w-0">
                <aside
                  aria-label="Three connected employer pricing levels"
                  style={{
                    background:
                      "radial-gradient(49% 52.4% at 50% 41.04%, #0074FF 0%, #000689 100%)",
                  }}
                  className="rounded-lg border border-[#0046C7]/35 p-[clamp(20px,3vw,30px)] text-white shadow-web-medium"
                >
                  <div className="text-sm font-bold uppercase tracking-widest text-[#00FFC8]">
                    THE CONNECT EC PROGRESSION
                  </div>
                  <div className="exo-2 mt-1.5 text-h3 font-extrabold text-white">
                    See. Understand. Act.
                  </div>
                  <p className="mt-1.5 text-xl font-medium text-[#DEEDFF]">
                    Choose the level of organizational insight that fits your
                    hiring needs.
                  </p>

                  <div className="mt-5 grid gap-2.5">
                    {LADDER_ROWS.map((row) => (
                      <div
                        key={row.num}
                        className={`flex items-center justify-between gap-3 rounded-md border px-4 py-3 text-[#1B1C17] ${
                          row.highlighted
                            ? "border-[1.5px] border-[#00FFC8] bg-white shadow-[0_0_24px_rgba(0,255,200,0.2)]"
                            : "border-[#DEEDFF] bg-white shadow-web-mini"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex size-9 shrink-0 items-center justify-center rounded-sm border text-lg font-extrabold ${
                              row.highlighted
                                ? "border-[#0668E1] bg-[#0668E1] text-white"
                                : "border-[#B2D0F6] bg-[#EEF6FF] text-[#0668E1]"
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
                        <span
                          className={`rounded-full border px-3 py-1 text-sm font-bold uppercase tracking-wider ${
                            row.highlighted
                              ? "border-[#0668E1] bg-[#0668E1] text-white"
                              : "border-[#B2D0F6] bg-[#EEF6FF] text-[#0668E1]"
                          }`}
                        >
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/25 pt-3.5 text-lg font-medium text-[#DEEDFF]">
                    <span className="text-[#00FFC8]" aria-hidden="true">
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
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-white py-[clamp(40px,6.5vw,84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <Reveal className="mx-auto max-w-[780px] text-center">
                <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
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

              <div className="mt-[clamp(24px,4vw,36px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {PLANS.map((plan, i) => (
                  <Reveal key={plan.id} delay={i * 0.08} className="h-full">
                    <article
                      style={
                        plan.pro
                          ? {
                              background:
                                "radial-gradient(49% 52.4% at 50% 41.04%, #0074FF 0%, #000689 100%)",
                            }
                          : undefined
                      }
                      className={`relative flex h-full flex-col overflow-hidden rounded-md border p-[clamp(20px,2.8vw,30px)] ${
                        plan.pro
                          ? "border-[#0046C7]/35 text-white shadow-web-medium"
                          : "border-[#DEEDFF] bg-white text-[#1B1C17] shadow-web-mini"
                      }`}
                    >
                      {!plan.pro && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#3D94FF_0%,#0668E1_100%)]"
                        />
                      )}
                      <span
                        className={`text-sm font-bold uppercase tracking-widest ${
                          plan.pro ? "text-[#00FFC8]" : "text-[#0668E1]"
                        }`}
                      >
                        {plan.tier}
                      </span>
                      <h3 className="exo-2 mt-1.5 text-h3 font-extrabold">
                        {plan.name}
                      </h3>

                      <div className="mt-3">
                        <span className="exo-2 block text-h4 font-extrabold">
                          {plan.price}
                        </span>
                        <small
                          className={`block text-lg font-medium ${
                            plan.pro ? "text-[#DEEDFF]" : "text-[#727272]"
                          }`}
                        >
                          {plan.priceSub}
                        </small>
                      </div>

                      <p
                        className={`mt-3 text-xl font-medium leading-relaxed ${
                          plan.pro ? "text-[#EEF6FF]" : "text-[#525252]"
                        }`}
                      >
                        {plan.purpose}
                      </p>

                      <hr
                        className={`my-5 border-t ${
                          plan.pro ? "border-white/25" : "border-[#DEEDFF]"
                        }`}
                      />

                      <p
                        className={`text-sm font-bold uppercase tracking-widest ${
                          plan.pro ? "text-[#DEEDFF]" : "text-[#0668E1]"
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
                            <span
                              className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                                plan.pro
                                  ? "bg-white/15 text-[#00FFC8]"
                                  : "bg-[#EEF6FF] text-[#0668E1]"
                              }`}
                            >
                              <Check className="size-3.5" aria-hidden="true" />
                            </span>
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
                        className={`mt-5 flex items-center justify-between gap-3 rounded-md border px-4 py-3 ${
                          plan.pro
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
                            className={`inline-flex min-h-btn-h w-full cursor-pointer items-center justify-center gap-2 rounded-md border-[2px] px-5 py-2 text-xl font-bold transition-all ${
                              plan.pro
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
                          className={`mt-2.5 text-center text-sm font-medium ${
                            plan.pro ? "text-[#DEEDFF]" : "text-[#727272]"
                          }`}
                        >
                          {plan.note}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3.5 rounded-r-md border-l-[3px] border-[#0668E1] bg-[#F2F8FF] p-5 text-xl font-medium leading-relaxed text-[#303030]">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0668E1] text-lg font-bold text-white"
                >
                  ↗
                </span>
                <div>
                  <strong className="font-bold text-[#1B1C17]">
                    One system, shared essentials.
                  </strong>{" "}
                  Easy Scheduler is open to all users. Easy Predictor is
                  available in every employer workspace; the subscription
                  determines its predictive visibility. Recruiter and candidate
                  app access remains free.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Capabilities Comparison Table */}
        <section
          id="compare"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,6.5vw,84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <Reveal className="max-w-[780px]">
                <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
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
                <table className="w-full min-w-[660px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#DEEDFF] bg-[#EEF6FF]">
                      <th
                        scope="col"
                        className="px-5 py-4 text-xl font-extrabold text-[#1B1C17]"
                      >
                        Capability
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-4 text-center text-xl font-extrabold text-[#1B1C17]"
                      >
                        Visibility
                        <small className="block text-sm font-bold text-[#0668E1]">
                          Free
                        </small>
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-4 text-center text-xl font-extrabold text-[#1B1C17]"
                      >
                        Diagnosis
                        <small className="block text-sm font-bold text-[#0668E1]">
                          Custom
                        </small>
                      </th>
                      <th
                        scope="col"
                        className="bg-[#0668E1] px-5 py-4 text-center text-xl font-extrabold text-white"
                      >
                        Alignment
                        <small className="block text-sm font-bold text-[#DEEDFF]">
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
                ✓ Included · — Not included in that tier. Pricing and commercial
                terms for paid plans are provided on request.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Easy Predictor & Interactive Window Calculator */}
        <section
          id="predictor"
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-white py-[clamp(40px,6.5vw,84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-lg px-[clamp(16px,5vw,64px)] lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal>
                <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
                  Easy Predictor · All Employer Tiers
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  One Predictor.
                  <br />
                  Three Levels of Visibility.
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
                <div className="relative overflow-hidden rounded-md border border-[#B2D0F6] bg-[#F2F8FF] p-[clamp(20px,3vw,30px)] shadow-web-medium">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#3D94FF_0%,#0668E1_50%,#004BA6_100%)]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEEDFF] pb-3">
                    <b className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                      Explore an intervention window
                    </b>
                    <small className="rounded-full border border-[#B2D0F6] bg-white px-3 py-0.5 text-sm font-bold text-[#0668E1]">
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
                        className="rounded-sm bg-[#0668E1] px-3 py-1 text-lg font-extrabold text-white"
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
          className="scroll-mt-24 w-full border-b border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,6.5vw,84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <Reveal className="mx-auto max-w-[780px] text-center">
                <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
                  Who pays for Connect EC?
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  One Connected Journey. Different Access Needs.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Employer subscriptions expand organizational capabilities.
                  Recruiters and candidates use the app for free.
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,3.5vw,32px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {AUDIENCES.map((aud, i) => (
                  <Reveal key={aud.role} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(20px,2.8vw,28px)] shadow-web-mini">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#3D94FF_0%,#0668E1_50%,#004BA6_100%)]"
                      />
                      <div className="flex size-11 items-center justify-center rounded-sm border border-[#B2D0F6] bg-[#EEF6FF] text-[#0668E1]">
                        {aud.icon === "employer" && (
                          <Building2 className="size-5" aria-hidden="true" />
                        )}
                        {aud.icon === "recruiter" && (
                          <Users className="size-5" aria-hidden="true" />
                        )}
                        {aud.icon === "candidate" && (
                          <Compass className="size-5" aria-hidden="true" />
                        )}
                      </div>
                      <h3 className="exo-2 mt-4 text-h4 font-extrabold text-[#1B1C17]">
                        {aud.role}
                      </h3>
                      <p className="mt-2.5 mb-5 text-xl font-medium leading-relaxed text-[#525252]">
                        {aud.copy}
                      </p>
                      <div className="mt-auto rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3.5 py-2 text-lg font-bold text-[#0668E1]">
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
          className="scroll-mt-24 w-full bg-white py-[clamp(40px,6.5vw,84px)]"
        >
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="mx-auto max-w-[920px] px-[clamp(16px,5vw,64px)]">
              <Reveal className="text-center">
                <span className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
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
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-xl font-bold text-[#1B1C17] hover:bg-[#F2F8FF]"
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
                            <p className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-4 text-xl font-medium leading-relaxed text-[#525252]">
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

        {/* Section 7: Closing CTA Banner (Home Primary Blue Gradient) */}
        <section className="w-full border-t border-white/20 bg-[linear-gradient(190.87deg,#0075FF_15.37%,#004BA6_84.69%)] py-[clamp(44px,6.5vw,84px)] text-center text-white">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <Reveal className="mx-auto max-w-[820px] px-[clamp(16px,5vw,64px)]">
              <span className="mb-md inline-block rounded-full border border-white/30 bg-white/15 px-md py-1 text-xl font-bold uppercase tracking-widest text-white">
                Connect EC® · The Hiring Alignment System™
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-white">
                Begin with Visibility.
                <span className="block text-[#DEEDFF]">
                  Build Toward Alignment.
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-[640px] text-base font-medium leading-relaxed text-[#EEF6FF]">
                Start with a connected hiring foundation. Expand diagnosis and
                predictive visibility when the next level of hiring complexity
                calls for it.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <GradientButton
                  text="Start Free"
                  link={EMPLOYER_REGISTER_URL}
                  variant="white"
                  className="w-full sm:w-fit"
                />
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      "",
                      "Discuss Your Hiring Alignment Requirements"
                    )
                  }
                  className="inline-flex min-h-btn-h w-full cursor-pointer items-center justify-center gap-2 rounded-md border-[2px] border-white bg-transparent px-[clamp(14px,3vw,28px)] py-2 text-xl font-bold text-white transition-colors hover:bg-white/15 sm:w-fit"
                >
                  <span>Discuss Your Requirements</span>
                  <ArrowRight
                    className="size-iconsize-sm shrink-0"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <p className="mt-4 text-xl font-medium text-[#DEEDFF]">
                Recruiter and candidate access remains free.
              </p>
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
      <tr className="border-t border-[#DEEDFF] bg-[#F2F8FF]">
        <th
          colSpan={4}
          scope="rowgroup"
          className="px-5 py-3 text-sm font-bold uppercase tracking-widest text-[#0668E1]"
        >
          {group.category}
        </th>
      </tr>
      {group.rows.map(([cap, v, d, a]) => (
        <tr key={cap} className="border-t border-[#DEEDFF]">
          <th
            scope="row"
            className="px-5 py-3.5 text-lg font-semibold text-[#1B1C17]"
          >
            {cap}
          </th>
          <td className="px-5 py-3.5 text-center text-lg font-bold text-[#0668E1]">
            <span className={v === "—" ? "text-[#94A3B8]" : undefined}>{v}</span>
          </td>
          <td className="px-5 py-3.5 text-center text-lg font-bold text-[#0668E1]">
            <span className={d === "—" ? "text-[#94A3B8]" : undefined}>{d}</span>
          </td>
          <td className="bg-[#EEF6FF]/65 px-5 py-3.5 text-center text-lg font-extrabold text-[#0668E1]">
            {a}
          </td>
        </tr>
      ))}
    </>
  );
}
