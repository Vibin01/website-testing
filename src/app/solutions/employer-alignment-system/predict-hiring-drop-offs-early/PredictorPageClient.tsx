"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  EmployerChallengeSplit,
  EmployerClosingSection,
  EmployerHeroSection,
  EmployerMidCta,
  EmployerPageShell,
  EmployerStepsSection,
  EmployerSuiteBar,
  EmployerWidgetFrame,
} from "@/components/solutions/employer/EmployerSolutionShared";
import { Reveal } from "@/app/home/MotionReveal";

type PredictorStage = "Interview" | "Offer";

const PLANS = ["Tier 1 · Free", "Tier 2 · Diagnosis", "Tier 3 · Alignment"];
const RATES = [0.1, 0.2, 0.4];

function formatDuration(days: number) {
  let minutes = Math.round(days * 24 * 60);
  const wholeDays = Math.floor(minutes / 1440);
  minutes -= wholeDays * 1440;
  const hours = Math.floor(minutes / 60);
  minutes -= hours * 60;
  const parts: string[] = [];
  if (wholeDays) parts.push(`${wholeDays} ${wholeDays === 1 ? "day" : "days"}`);
  if (hours) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  if (minutes) parts.push(`${minutes} ${minutes === 1 ? "minute" : "minutes"}`);
  return parts.length ? parts.join(" and ") : "less than a minute";
}

function formatPreviewDuration(days: number) {
  const totalMinutes = Math.round(days * 24 * 60);
  const parts: string[] = [];
  if (totalMinutes >= 1440) {
    const wholeDays = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    parts.push(`${wholeDays} ${wholeDays === 1 ? "day" : "days"}`);
    if (hours) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  } else {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
    if (minutes) parts.push(`${minutes} ${minutes === 1 ? "minute" : "minutes"}`);
  }
  return parts.join(" and ") || "Under 1 minute";
}

const STEPS = [
  {
    tag: "01 · Review",
    title: "Recognize the signal",
    copy: "Review recorded interview responses and active-offer signals, including candidates grouped by risk level.",
  },
  {
    tag: "02 · Identify",
    title: "Identify the intervention window",
    copy: "See the relevant time window within the interview or joining timeline and identify cases needing attention.",
  },
  {
    tag: "03 · Act",
    title: "Coordinate follow-up",
    copy: "Prioritize recruiter follow-up appropriate to the candidate’s stage and available time.",
  },
];

const SIGNALS = [
  {
    tag: "Interview risk",
    title: "Review interview-stage candidates",
    copy: "See candidates grouped as Stable, Moderate, or High risk, alongside the available interview response and engagement signals.",
  },
  {
    tag: "Offer risk",
    title: "Review active offers",
    copy: "See active offers grouped by risk level and current engagement. Declined and closed offers are excluded from active offer review.",
  },
  {
    tag: "Early Intervention Queue",
    title: "Focus the next follow-up",
    copy: "Review candidates by joining window, offer risk, and assigned recruiter, with interview and offer signals available for context.",
  },
];

export default function PredictorPageClient() {
  const [stage, setStage] = useState<PredictorStage>("Interview");
  const [tier, setTier] = useState<number>(1);
  const [dur, setDur] = useState<Record<PredictorStage, number>>({
    Interview: 14,
    Offer: 30,
  });

  const interview = stage === "Interview";
  const d = dur[stage];
  const max = interview ? 30 : 90;
  const p = RATES[tier];
  const windowDays = d * p;
  const opensAfterDays = d * (1 - p);
  const eventName = interview ? "interview" : "joining";
  const pctWidth = `${(windowDays / d) * 100}%`;
  const presets = interview ? [1, 7, 14, 30] : [7, 30, 60, 90];

  const handleDaysChange = (val: number) => {
    if (!Number.isFinite(val)) return;
    const clamped = Math.max(1, Math.min(max, val));
    setDur((prev) => ({ ...prev, [stage]: clamped }));
  };

  const heroWidget = (
    <EmployerWidgetFrame title="Intervention Window Preview" badge="Quick preview">
      <p className="text-lg font-medium leading-snug text-[#525252]">
        Select a hiring stage and timeline to see how intervention time varies
        with the selected plan.
      </p>

      <div
        role="group"
        aria-label="Choose a hiring stage"
        className="mt-3 grid grid-cols-2 gap-1.5"
      >
        {(["Interview", "Offer"] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={stage === s}
            onClick={() => setStage(s)}
            className={`h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border text-lg font-bold leading-none transition-colors sm:text-lg ${
              stage === s
                ? "border-[#0668E1] bg-[#0668E1] text-white"
                : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6] hover:text-[#0668E1]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3.5">
        <div className="flex items-center justify-between text-lg font-bold text-[#1B1C17]">
          <label htmlFor="mini-days">Timeline duration</label>
          <output htmlFor="mini-days" className="text-[#0668E1]">
            {d} {d === 1 ? "day" : "days"}
          </output>
        </div>
        <input
          id="mini-days"
          type="range"
          min={1}
          max={max}
          value={d}
          aria-label="Preview timeline duration in days"
          onChange={(e) => handleDaysChange(Number(e.target.value))}
          className="mt-1.5 h-2 w-full cursor-pointer accent-[#0668E1]"
        />
        <div className="mt-1 flex items-center justify-between text-lg font-semibold text-[#727272]">
          <span>1 day</span>
          <span>{max} days</span>
        </div>
      </div>

      <div
        aria-atomic="true"
        aria-live="polite"
        className="mt-3.5 rounded-md border border-[#B2D0F6] bg-[#EEF6FF] p-4"
      >
        <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
          Illustrative estimate · {PLANS[tier]}
        </p>
        <output className="exo-2 mt-1 block text-h4 font-extrabold text-[#1B1C17]">
          {formatPreviewDuration(windowDays)}
        </output>
        <span className="block text-lg font-bold tracking-wider text-[#525252]">
          Potential intervention time
        </span>

        <div
          aria-hidden="true"
          className="relative mt-3 h-3 overflow-hidden rounded-full bg-white"
        >
          <span
            className="absolute inset-y-0 right-0 rounded-full bg-[#0668E1] transition-all duration-200"
            style={{ width: pctWidth }}
          />
        </div>

        <div className="mt-2 flex min-h-[2.6em] items-start justify-between gap-2 text-lg font-bold text-[#525252]">
          <span>
            {interview ? "Interview Notification" : "Offer release"} · Day 0
          </span>
          <span>
            {interview ? "Scheduled interview" : "Scheduled joining"} · Day {d}
          </span>
        </div>

        <p className="mt-2.5 min-h-[2.8em] text-lg font-semibold text-[#0668E1]">
          The potential window opens {formatPreviewDuration(opensAfterDays)}{" "}
          after {interview ? "Interview Notification." : "offer release."}
        </p>
      </div>

      <a
        href="#calculator"
        className="mt-3 inline-flex items-center gap-1.5 text-lg font-bold text-[#0668E1] hover:underline"
      >
        <span>Explore the detailed calculator</span>
        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </a>

      <p className="mt-2 text-lg font-medium leading-relaxed text-[#727272]">
        Illustrative time-window calculation · The window percentage is
        plan-based, not a probability of no-show or offer loss. Separate from the
        live dashboard.
      </p>
    </EmployerWidgetFrame>
  );

  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Predictor · Predictive Alignment for Employers"
        titleLine1="Hiring Continuity,"
        titleAccent="Protected."
        leads={[
          <p key="1" className="font-bold text-[#1B1C17]">
            Recognize interview and offer risk while there is still an
            opportunity to act.
          </p>,
          <p key="2">
            Easy Predictor makes risk signals, candidate attention priorities
            and intervention windows visible—helping employers focus timely
            recruiter follow-up before key hiring events.
          </p>,
        ]}
        anchorLabel="Explore predictive signals"
        anchorHref="#signals"
        trustNote="Free account registration · Feature access depends on your plan."
        widget={heroWidget}
      />

      <EmployerChallengeSplit
        eyebrow="The employer challenge"
        title="Status remains confirmed. Candidate conditions may change."
        lead="A candidate may accept an interview or offer and later become less responsive, face a change in availability, or need further discussion. If the team sees only the recorded status, an opportunity to follow up may be missed."
        body={
          <p>
            <strong className="font-bold text-[#1B1C17]">Easy Predictor</strong>{" "}
            helps employers review current risk signals and intervention windows
            across interview and offer stages.
          </p>
        }
      />

      <EmployerStepsSection
        eyebrow="Predictive alignment in action"
        title="Recognize the Signal. Find the Window. Act in Time."
        steps={STEPS}
      />

      <section
        id="signals"
        className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="w-full">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Predictor signals
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                Which candidates need attention before the next milestone?
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                Review interview and active-offer risk categories, then
                prioritize timely follow-up. Dashboard measures also summarize
                Hiring Risk Exposure, Predicted Offer Loss, Average
                Intervention Window and Offer Stability.
              </p>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-[#525252]">
                The dashboard overview also summarizes Hiring Risk Exposure,
                Predicted Offer Loss, Average Intervention Window and Offer
                Stability.
              </p>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-md md:grid-cols-3">
              {SIGNALS.map((sig, i) => (
                <Reveal key={sig.tag} delay={i * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                    <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                      {sig.tag}
                    </p>
                    <h3 className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]">
                      {sig.title}
                    </h3>
                    <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                      {sig.copy}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Calculator */}
      <section
        id="calculator"
        className="scroll-mt-24 w-full bg-white py-[clamp(40px,calc(84/1920*100vw),84px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="w-full">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Intervention window calculator
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                How much time remains for intervention?
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                Choose Interview or Offer, set the time to the next milestone
                and compare available intervention windows across plans. This
                illustrates when a follow-up window begins—not whether a
                candidate will attend or join.
              </p>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-lg rounded-lg border border-[#B2D0F6] bg-white p-[clamp(20px,calc(32/1920*100vw),32px)] shadow-web-medium lg:grid-cols-[0.95fr_1.05fr]">
              {/* Controls Column */}
              <div className="space-y-5">
                <fieldset>
                  <legend className="mb-2 text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    Hiring stage
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {(["Interview", "Offer"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={stage === s}
                        onClick={() => setStage(s)}
                        className={`card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold leading-none shadow-none! transition-colors hover:shadow-none! ${
                          stage === s
                            ? "border-[#0668E1] bg-[#0668E1] text-white"
                            : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#0668E1] hover:bg-[#0668E11A] hover:text-[#0668E1]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    Plan tier
                  </legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {PLANS.map((name, i) => (
                      <button
                        key={name}
                        type="button"
                        aria-pressed={tier === i}
                        onClick={() => setTier(i)}
                        className={`card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold leading-none shadow-none! transition-colors hover:shadow-none! ${
                          tier === i
                            ? "border-[#0668E1] bg-[#0668E1] text-white"
                            : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#0668E1] hover:bg-[#0668E11A] hover:text-[#0668E1]"
                        }`}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="days"
                    className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]"
                  >
                    Hiring timeline duration (days)
                  </label>
                  <div className="mt-2 flex items-center gap-3">
                    <input
                      id="days"
                      type="number"
                      min={1}
                      max={max}
                      value={d}
                      onChange={(e) =>
                        handleDaysChange(Number(e.target.value))
                      }
                      className="w-24 rounded-sm border border-[#B2D0F6] bg-white px-3 py-2 text-lg font-extrabold text-[#1B1C17] outline-none focus:border-[#0668E1]"
                    />
                    <input
                      type="range"
                      min={1}
                      max={max}
                      value={d}
                      aria-label="Hiring timeline in days"
                      onChange={(e) =>
                        handleDaysChange(Number(e.target.value))
                      }
                      className="h-2 flex-1 cursor-pointer accent-[#0668E1]"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {presets.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => handleDaysChange(v)}
                        className={`card-hover-shadow inline-flex h-9 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3.5 text-lg font-bold transition-colors ${
                          d === v
                            ? "border-[#0668E1] bg-[#0668E1] text-white"
                            : "border-[#B2D0F6] bg-white text-[#0668E1] hover:bg-[#EEF6FF]"
                        }`}
                      >
                        {v} {v === 1 ? "day" : "days"}
                      </button>
                    ))}
                  </div>

                  <p className="mt-2.5 text-lg font-medium text-[#727272]">
                    {interview
                      ? "Interview Notification to scheduled interview · 1–30 days"
                      : "Offer release to scheduled joining · 1–90 days"}
                  </p>
                </div>
              </div>

              {/* Output Column */}
              <div className="rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  {stage} · {PLANS[tier]}
                </p>
                <output
                  aria-live="polite"
                  className="exo-2 mt-1 block text-h3 font-extrabold text-[#1B1C17]"
                >
                  {formatDuration(windowDays)}
                </output>
                <strong className="block text-lg font-bold uppercase tracking-wider text-[#525252]">
                  Estimated intervention time
                </strong>

                <div
                  aria-hidden="true"
                  className="relative mt-4 h-3.5 overflow-hidden rounded-full bg-[#EEF6FF]"
                >
                  <span
                    className="absolute inset-y-0 right-0 rounded-full bg-[#0668E1] transition-all duration-200"
                    style={{ width: pctWidth }}
                  />
                </div>

                <div className="mt-4 min-h-[112px] space-y-1.5 font-medium text-[#303030]">
                  <p className="text-xl">
                    You have{" "}
                    <strong className="font-bold text-[#0668E1]">
                      {formatDuration(windowDays)}
                    </strong>{" "}
                    to intervene before the scheduled {eventName}.
                  </p>
                  <p className="text-xl">
                    Your window opens{" "}
                    <strong className="font-bold text-[#1B1C17]">
                      {formatDuration(opensAfterDays)}
                    </strong>{" "}
                    after {interview ? "Interview Notification" : "offer release"}{" "}
                    and covers the final{" "}
                    <strong className="font-bold text-[#1B1C17]">
                      {Math.round(p * 100)}%
                    </strong>{" "}
                    of the {d}-day timeline.
                  </p>
                </div>

                <hr className="my-4 border-t border-[#DEEDFF]" />

                <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                  Compare intervention windows by tier
                </h3>
                <div className="mt-2.5 grid gap-2">
                  {PLANS.map((name, i) => (
                    <div
                      key={name}
                      className={`flex items-center justify-between rounded-sm border px-3.5 py-2 text-lg font-bold ${
                        tier === i
                          ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                          : "border-[#DEEDFF] bg-white text-[#303030]"
                      }`}
                    >
                      <span>
                        {name} · {Math.round(RATES[i] * 100)}%
                      </span>
                      <strong>{formatDuration(d * RATES[i])}</strong>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-lg font-medium leading-relaxed text-[#727272]">
                  Illustrative, plan-based time calculation using the selected
                  timeline and 10% / 20% / 40% windows. These percentages
                  represent portions of time, not candidate risk probabilities.
                  The actual dashboard&apos;s Average Intervention Window is a
                  separate measure.
                </p>
              </div>
            </div>

            <EmployerMidCta
              headline="Ready to protect a critical hiring transition?"
              subtext="Review interview and offer risk signals, then prioritize follow-up within the available window."
            />
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="predictor" />

      <EmployerClosingSection
        eyebrow="EASY PREDICTOR · PREDICTIVE ALIGNMENT"
        title="See Risk Before the Transition Breaks."
        copy="Review risk signals and the time available to respond across interviews, offers and joining transitions."
        principle="See Earlier. Intervene in Time."
      />
    </EmployerPageShell>
  );
}
