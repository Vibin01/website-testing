"use client";

import { useState } from "react";
import {
  EmployerAccordionList,
  EmployerChallengeSplit,
  EmployerClosingSection,
  EmployerHeroSection,
  EmployerMidCta,
  EmployerPageShell,
  EmployerStepsSection,
  EmployerSuiteBar,
  EmployerWidgetFrame,
  type AccordionItemData,
} from "@/components/solutions/employer/EmployerSolutionShared";
import { Reveal } from "@/app/home/MotionReveal";

const STEPS = [
  {
    tag: "01 · Define",
    title: "Define the quarterly hiring target",
    copy: "Set the hiring outcome and target period your team is working toward.",
  },
  {
    tag: "02 · Review",
    title: "Review the conditions",
    copy: "Review applicant flow per job and hiring velocity, while distinguishing interview acceptance from attendance and offer acceptance from joining outcomes.",
  },
  {
    tag: "03 · Adjust",
    title: "Adjust the response",
    copy: "Identify where the plan may need changes to priorities, capacity, or execution.",
  },
];

const DEEP_DIVE_ITEMS: AccordionItemData[] = [
  {
    tag: "Organization target",
    question: "How many joiners remain against our quarterly target?",
    pill: "Target progress",
    leftLabel: "What you see",
    leftCopy:
      "Shows completed hires against the quarterly target and the remaining hiring requirement.",
    rightLabel: "What it means",
    rightCopy:
      "It gives progress a clear reference point and shows how many hires remain.",
    recommendationTitle: "What you can do",
    recommendationCopy:
      "Review open positions and active hiring activity, then focus the plan on roles that can close the remaining gap.",
    scopeLabel: "Conditions considered:",
    scopeCopy: "Target period · completed hires · open positions.",
  },
  {
    tag: "Applicant per job",
    question: "Is applicant flow supporting our open positions?",
    pill: "Applicant flow",
    leftLabel: "What you see",
    leftCopy:
      "Shows applicant volume per position alongside open demand and candidate progression.",
    rightLabel: "What it means",
    rightCopy:
      "Different roles may need different sourcing effort to support target progress.",
    recommendationTitle: "What you can do",
    recommendationCopy:
      "Maintain outreach where flow is sufficient; reinforce sourcing for roles with limited applicant activity.",
    scopeLabel: "Conditions considered:",
    scopeCopy: "Open positions · applicant flow · candidate progression.",
  },
  {
    tag: "Hiring velocity",
    question: "Is our current hiring pace supporting the remaining target?",
    pill: "Hiring pace",
    leftLabel: "What you see",
    leftCopy: "Shows recorded hiring progress over the selected target period.",
    rightLabel: "What it means",
    rightCopy:
      "A change in pace can affect the time available to complete remaining hires.",
    recommendationTitle: "What you can do",
    recommendationCopy:
      "Review the roles or stages slowing progress, then confirm the next step with their owners.",
    scopeLabel: "Conditions considered:",
    scopeCopy:
      "Target period · completed hires · open positions · hiring pace.",
  },
  {
    tag: "Interview acceptance & attendance",
    question: "Where are interview participation and attendance weakening?",
    pill: "Interview continuity",
    leftLabel: "What you see",
    leftCopy:
      "Separates accepted interview invitations from completed interviews and recorded no-shows.",
    rightLabel: "What it means",
    rightCopy:
      "Acceptance alone does not confirm attendance; the distinction shows where participation needs attention.",
    recommendationTitle: "What you can do",
    recommendationCopy:
      "Follow up on unanswered invitations; for missed interviews, review availability, communication and coordination before rescheduling.",
    scopeLabel: "Conditions considered:",
    scopeCopy:
      "Interview invitation · candidate response · scheduled interview · attendance outcome · recorded no-show.",
  },
  {
    tag: "Offer acceptance & joining",
    question: "Are accepted offers becoming actual joiners?",
    pill: "Offer-to-joining",
    leftLabel: "What you see",
    leftCopy:
      "Separates offers accepted or declined from completed joining outcomes.",
    rightLabel: "What it means",
    rightCopy:
      "An accepted offer does not confirm that a candidate will join; each outcome marks a different stage.",
    recommendationTitle: "What you can do",
    recommendationCopy:
      "Review pending decisions and joining dates; keep follow-up clear after acceptance and update changes promptly.",
    scopeLabel: "Conditions considered:",
    scopeCopy:
      "Extended offers · accepted or declined decisions · joining status · joining date · recorded follow-up.",
  },
];

function CalibratorSimulatorWidget() {
  const [target, setTarget] = useState(20);
  const [joins, setJoins] = useState(8);
  const [quarter, setQuarter] = useState(55);

  const completion = Math.round((100 * joins) / target);
  const remaining = Math.max(0, target - joins);
  const remainingDays = Math.max(1, Math.round((90 * (100 - quarter)) / 100));
  const weekly = (remaining * 7) / remainingDays;
  const behind = (joins / target) * 100 < quarter;

  let label = "Monitor progress";
  let statusTone = "is-info" as "is-ok" | "is-warn" | "is-info";
  let focusHeading = "Progress is at or ahead of even pace";
  let focusCopy =
    "The sample is at or ahead of a uniform time-based target pace. Continue reviewing hiring conditions and conversion signals.";

  if (remaining === 0) {
    label = "Target achieved";
    statusTone = "is-ok";
    focusHeading = "Target achieved or exceeded";
    focusCopy =
      "The sample quarterly target is complete. Review the remaining hiring activity and next-quarter priorities.";
  } else if (behind) {
    label = "Review hiring pace";
    statusTone = "is-warn";
    focusHeading = "Review the remaining hiring pace";
    focusCopy = `With ${remainingDays} illustrative days left, the remaining ${remaining} joiners require approximately ${weekly.toFixed(1)} joiners per week.`;
  }

  const badgeColors =
    statusTone === "is-ok"
      ? "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
      : statusTone === "is-warn"
        ? "border-[#F59E0B]/40 bg-[#FFF4DF] text-[#895400]"
        : "border-[#B2D0F6] bg-[#EEF6FF] text-[#0668E1]";

  return (
    <EmployerWidgetFrame
      title="Hiring Target Calibration"
      badge="Interactive illustration"
    >
      <p className="text-lg font-medium leading-snug text-[#525252]">
        Adjust the sample target, joiners and time elapsed to see what the
        remaining period requires.
      </p>

      <div className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="cal-demo-target"
            className="flex items-center justify-between text-lg font-bold text-[#1B1C17]"
          >
            <span>Quarterly hiring target</span>
            <span className="text-[#0668E1]">{target} joiners</span>
          </label>
          <input
            id="cal-demo-target"
            type="range"
            min={10}
            max={60}
            step={1}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="mt-1.5 h-2 w-full cursor-pointer accent-[#0668E1]"
          />
        </div>

        <div>
          <label
            htmlFor="cal-demo-joins"
            className="flex items-center justify-between text-lg font-bold text-[#1B1C17]"
          >
            <span>Joiners so far</span>
            <span className="text-[#0668E1]">
              {joins === 1 ? "1 joiner" : `${joins} joiners`}
            </span>
          </label>
          <input
            id="cal-demo-joins"
            type="range"
            min={0}
            max={80}
            step={1}
            value={joins}
            onChange={(e) => setJoins(Number(e.target.value))}
            className="mt-1.5 h-2 w-full cursor-pointer accent-[#0668E1]"
          />
        </div>

        <div>
          <label
            htmlFor="cal-demo-quarter"
            className="flex items-center justify-between text-lg font-bold text-[#1B1C17]"
          >
            <span>Quarter elapsed</span>
            <span className="text-[#0668E1]">{quarter}%</span>
          </label>
          <input
            id="cal-demo-quarter"
            type="range"
            min={10}
            max={95}
            step={5}
            value={quarter}
            onChange={(e) => setQuarter(Number(e.target.value))}
            className="mt-1.5 h-2 w-full cursor-pointer accent-[#0668E1]"
          />
        </div>
      </div>

      {/* Progress Meter */}
      <div
        role="group"
        aria-label="Target completion"
        className="mt-4 rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-3.5"
      >
        <div className="flex items-center justify-between text-lg font-bold">
          <span className="text-[#1B1C17]">Target completed</span>
          <strong className="text-[#0668E1]">{completion}%</strong>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#DEEDFF]">
          <div
            className="h-full rounded-full bg-[#0668E1] transition-all duration-150"
            style={{ width: `${Math.min(100, completion)}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-lg font-semibold text-[#727272]">
          <span>0%</span>
          <span>Target: 100%</span>
        </div>
      </div>

      {/* KPI Results */}
      <div
        aria-atomic="true"
        aria-live="polite"
        className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
      >
        <div className="rounded-sm border border-[#DEEDFF] bg-white p-3">
          <b className="exo-2 block text-h5 font-extrabold text-[#1B1C17]">
            {remaining}
          </b>
          <span className="text-lg font-medium text-[#525252]">
            Joiners remaining
          </span>
        </div>
        <div className="rounded-sm border border-[#DEEDFF] bg-white p-3">
          <b className="exo-2 block text-h5 font-extrabold text-[#1B1C17]">
            {remaining === 0 ? "0" : weekly.toFixed(1)}
          </b>
          <span className="text-lg font-medium text-[#525252]">
            Required joiners per week
          </span>
        </div>
        <div className={`rounded-sm border p-3 ${badgeColors}`}>
          <b className="block text-lg font-extrabold">{label}</b>
          <span className="text-lg font-medium opacity-90">
            Illustrative target pace comparison
          </span>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-3 rounded-sm border-l-4 border-[#0668E1] bg-[#EEF6FF] px-3.5 py-2.5"
      >
        <strong className="block text-lg font-extrabold text-[#0668E1]">
          {focusHeading}
        </strong>
        <p className="mt-0.5 text-lg font-medium leading-snug text-[#303030]">
          {focusCopy}
        </p>
      </div>

      <p className="mt-3 text-lg font-medium leading-relaxed text-[#727272]">
        Illustrative 90-day quarter; required weekly pace assumes an even
        distribution of remaining joiners over the remaining days. Not a
        forecast, predictive risk score or complete Calibrator diagnosis. Your
        dashboard uses your organization&apos;s actual data.
      </p>
    </EmployerWidgetFrame>
  );
}

export default function CalibratorPageClient() {
  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Calibrator · Target Alignment for Employers"
        titleLine1="Hiring Targets,"
        titleAccent="Aligned."
        leads={[
          <p key="1">
            Set quarterly hiring targets against the conditions required to
            achieve them.
          </p>,
          <p key="2">
            Review target progress, hiring velocity and conversion signals to
            recognize gaps and adjust execution before the quarter closes.
          </p>,
        ]}
        anchorLabel="Explore target alignment"
        anchorHref="#deep-dive"
        trustNote="Free account registration · Feature access depends on your plan."
        widget={<CalibratorSimulatorWidget />}
      />

      <EmployerChallengeSplit
        eyebrow="The employer challenge"
        title={
          <>
            The target is clear.
            <br />
            The path to reaching it may not be.
          </>
        }
        lead="A quarterly hiring target can remain unchanged while applicant flow, hiring velocity, interview responses, interview attendance, or offer outcomes shift."
        body={
          <p>
            <strong className="font-bold text-[#1B1C17]">Easy Calibrator</strong>{" "}
            helps employers review the quarterly hiring target alongside key
            recruitment signals, so planning can respond to the conditions
            behind progress.
          </p>
        }
      />

      <EmployerStepsSection
        eyebrow="Target alignment in action"
        title="Set the target. Review the signals. Adjust the plan."
        steps={STEPS}
      />

      <section
        id="deep-dive"
        className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="max-w-[780px]">
              <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Actions to reach target
              </p>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                Turn dashboard signals into a focused next action
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                Connect target progress, interview continuity and
                offer-to-joining outcomes with the supporting signals that can
                guide your next action.
              </p>
            </Reveal>

            <EmployerAccordionList items={DEEP_DIVE_ITEMS} defaultOpenIndex={0} />

            <EmployerMidCta
              headline="Review your quarterly target against your organization’s hiring signals."
              subtext="Explore the Employer workspace and adjust priorities with better visibility."
            />
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="calibrator" />

      <EmployerClosingSection
        eyebrow="EASY CALIBRATOR · TARGET ALIGNMENT"
        title="Make Hiring Targets Actionable."
        copy="Connect targets with execution signals. Recognize gaps and adjust the path toward achievement."
        principle="See the Gap. Calibrate the Path."
      />
    </EmployerPageShell>
  );
}
