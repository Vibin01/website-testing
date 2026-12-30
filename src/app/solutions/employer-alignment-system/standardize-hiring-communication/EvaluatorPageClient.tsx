"use client";

import { useState } from "react";
import {
  EmployerAccordionList,
  EmployerChallengeCards,
  EmployerClosingSection,
  EmployerHeroSection,
  EmployerPageShell,
  EmployerStepsSection,
  EmployerSuiteBar,
  EmployerWidgetFrame,
  type AccordionItemData,
} from "@/components/solutions/employer/EmployerSolutionShared";
import { Reveal } from "@/app/home/MotionReveal";

const ANALYSIS_DATA = {
  resume: {
    outcomes: [
      { label: "Rejected", count: 12, pct: "60%" },
      { label: "On Hold", count: 5, pct: "25%" },
      { label: "Scheduled", count: 3, pct: "15%" },
    ],
    skills: [
      { label: "JavaScript", count: 4 },
      { label: "SQL", count: 3 },
      { label: "Product design", count: 3 },
      { label: "Data analysis", count: 2 },
    ],
    misalignment: [
      { label: "Compensation", count: 3 },
      { label: "Market", count: 2 },
      { label: "Role Value", count: 3 },
      { label: "Execution", count: 2 },
    ],
  },
  interview: {
    outcomes: [
      { label: "Rejected", count: 6, pct: "50%" },
      { label: "On Hold", count: 3, pct: "25%" },
      { label: "To Be Offered", count: 3, pct: "25%" },
    ],
    skills: [
      { label: "JavaScript", count: 2 },
      { label: "SQL", count: 1 },
      { label: "Product design", count: 2 },
      { label: "Data analysis", count: 1 },
    ],
    misalignment: [
      { label: "Compensation", count: 2 },
      { label: "Market", count: 1 },
      { label: "Role Value", count: 1 },
      { label: "Execution", count: 1 },
    ],
  },
};

const TEMPLATE_DATA = {
  resume: {
    title: "Resume communication",
    subject: "Application update · [Role]",
    lines: [
      "Hello [Candidate],",
      "Thank you for applying to [Employer]. We have completed our resume review for [Role]. [Reason-specific context]",
      "Regards,",
      "[Recruiter]",
    ],
  },
  interview: {
    title: "Interview communication",
    subject: "Interview update · [Role]",
    lines: [
      "Hello [Candidate],",
      "Thank you for meeting with [Employer] about [Role]. [Outcome or feedback context]",
      "Regards,",
      "[Recruiter]",
    ],
  },
  offer: {
    title: "Offer communication",
    subject: "Offer update · [Role]",
    lines: [
      "Hello [Candidate],",
      "We are following up about your offer for [Role] with [Employer]. [Offer-related context]",
      "Regards,",
      "[Recruiter]",
    ],
  },
};

const CHALLENGE_CARDS = [
  {
    tag: "01 · Outcomes accumulate",
    title: "One decision shows only one case.",
    copy: "Resume and interview outcomes build across evaluations, while individual reviews can hide the broader distribution.",
  },
  {
    tag: "02 · Patterns need context",
    title: "Counts alone do not show composition.",
    copy: "Primary Skills and Misalignment views help teams examine how rejection outcomes are distributed.",
  },
  {
    tag: "03 · Feedback can vary",
    title: "Recurring decisions can sound different.",
    copy: "Without inbuilt templates, recruiters may communicate similar outcomes differently across stages.",
  },
];

const STEPS = [
  {
    tag: "01 · Analyze",
    title: "Review the evaluation picture.",
    copy: "Use Applicant Resume Analysis and Interview Outcome Analysis to review decisions after evaluations are complete.",
  },
  {
    tag: "02 · Examine",
    title: "See how rejection patterns form.",
    copy: "Read rejection breakdowns by Primary Skills or Misalignment across the resume and interview analysis views.",
  },
  {
    tag: "03 · Equip",
    title: "Give recruiters inbuilt templates.",
    copy: "Use Connect EC templates organized by stage and communication event across Resume, Interview and Offer.",
  },
  {
    tag: "04 · Contextualize",
    title: "Keep each message specific.",
    copy: "Carry employer language with candidate, role, reason and recruiter context into recruiter communication.",
  },
];

const DASHBOARD_VIEWS: AccordionItemData[] = [
  {
    tag: "Applicant Resume Analysis",
    question: "What do completed resume evaluations reveal?",
    leftLabel: "What you see",
    leftCopy:
      "Rejected, On Hold and Scheduled outcomes with counts and percentages; rejection breakdowns by Primary Skills and Misalignment.",
    rightLabel: "What you can do",
    rightCopy:
      "Review the mix of completed resume outcomes and examine where recorded rejection patterns merit attention.",
  },
  {
    tag: "Interview Outcome Analysis",
    question: "What do post-interview decisions reveal?",
    leftLabel: "What you see",
    leftCopy:
      "Rejected, On Hold and To Be Offered outcomes with counts and percentages; rejection breakdowns by Primary Skills and Misalignment.",
    rightLabel: "What you can do",
    rightCopy:
      "Review post-interview outcome patterns and investigate differences by skill or recorded misalignment category.",
  },
  {
    tag: "Connect EC Templates",
    question: "How can recruiters communicate decisions consistently?",
    leftLabel: "What you see",
    leftCopy:
      "Inbuilt Resume, Interview and Offer templates with stage-specific messages and relevant employer, candidate, role, reason and recruiter context.",
    rightLabel: "What you can do",
    rightCopy:
      "Use structured templates across applications, interviews, and offers while retaining employer-specific language. Template customization is available depending on the subscription plan, helping turn decisions into consistent candidate feedback.",
  },
];

function renderHighlightedLine(line: string) {
  const parts = line.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span
        key={idx}
        className="rounded-sm bg-[#EEF6FF] px-1.5 py-0.5 font-bold text-[#0668E1]"
      >
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

function EvaluatorWidget() {
  const [mode, setMode] = useState<"analysis" | "templates">("analysis");
  const [stage, setStage] = useState<"resume" | "interview">("resume");
  const [pattern, setPattern] = useState<"skills" | "misalignment">("skills");
  const [templateStage, setTemplateStage] = useState<
    "resume" | "interview" | "offer"
  >("resume");

  const currentAnalysis = ANALYSIS_DATA[stage];
  const rows = currentAnalysis[pattern];
  const maxCount = Math.max(...rows.map((r) => r.count));
  const distColors = ["bg-[#0668E1]", "bg-[#3D94FF]", "bg-[#93C5FD]"];

  const tmpl = TEMPLATE_DATA[templateStage];

  return (
    <EmployerWidgetFrame title="Easy Evaluator" badge="Analysis + Templates">
      <div
        role="group"
        aria-label="Choose Evaluator preview"
        className="grid grid-cols-2 gap-1.5"
      >
        {(
          [
            ["analysis", "Analysis"],
            ["templates", "Templates"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={mode === k}
            onClick={() => setMode(k)}
            className={`h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border text-lg font-bold leading-none transition-colors ${
              mode === k
                ? "border-[#0668E1] bg-[#0668E1] text-white"
                : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6] hover:text-[#0668E1]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 min-h-[340px]">
        {mode === "analysis" ? (
        <div
          aria-label="Post-evaluation analysis preview"
          className="space-y-3"
        >
          <p className="text-lg font-bold tracking-wider text-[#727272]">
            Post-evaluation analysis · Sample data
          </p>

          <div
            role="group"
            aria-label="Select analysis stage"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                ["resume", "Applicant Resume"],
                ["interview", "Interview Outcome"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={stage === k}
                onClick={() => setStage(k)}
                className={`h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold leading-none transition-colors ${
                  stage === k
                    ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                    : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="grid grid-cols-3 gap-2.5"
          >
            {currentAnalysis.outcomes.map((o) => (
              <div
                key={o.label}
                className="rounded-sm border border-[#DEEDFF] bg-white p-3"
              >
                <strong className="exo-2 block text-h5 font-extrabold text-[#1B1C17]">
                  {o.count}
                </strong>
                <span className="block text-lg font-semibold text-[#525252]">
                  {o.label}
                </span>
                <em className="mt-0.5 block text-lg font-bold not-italic text-[#0668E1]">
                  {o.pct}
                </em>
              </div>
            ))}
          </div>

          <div
            role="img"
            aria-label="Illustrative outcome distribution"
            className="h-3 overflow-hidden rounded-full bg-[#EEF6FF]"
          >
            <div className="flex h-full w-full overflow-hidden rounded-full">
              {currentAnalysis.outcomes.map((o, idx) => (
                <span
                  key={o.label}
                  className={`${distColors[idx]} transition-all duration-300`}
                  style={{ width: o.pct }}
                />
              ))}
            </div>
          </div>

          <div className="rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-lg font-extrabold text-[#1B1C17]">
                Rejection patterns by
              </strong>
              <div
                role="group"
                aria-label="Choose rejection pattern view"
                className="flex gap-1.5"
              >
                {(
                  [
                    ["skills", "Primary Skills"],
                    ["misalignment", "Misalignment"],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={pattern === k}
                    onClick={() => setPattern(k)}
                    className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2.5 py-1 text-lg font-bold transition-colors ${
                      pattern === k
                        ? "border-[#0668E1] bg-[#0668E1] text-white"
                        : "border-[#DEEDFF] bg-white text-[#525252]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div aria-live="polite" className="mt-3 space-y-2">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[110px_1fr_24px] items-center gap-2.5 text-lg font-semibold"
                >
                  <span className="truncate text-[#303030]">{row.label}</span>
                  <span className="block h-2.5 overflow-hidden rounded-full bg-[#DEEDFF]">
                    <span
                      className="block h-full rounded-full bg-[#0668E1] transition-all duration-300"
                      style={{
                        width: `${Math.round((row.count / maxCount) * 100)}%`,
                      }}
                    />
                  </span>
                  <strong className="text-right text-[#0668E1]">
                    {row.count}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
        ) : (
        <div
          aria-label="Communication template preview"
          className="space-y-3"
        >
          <p className="text-lg font-bold uppercase tracking-widest text-[#727272]">
            Inbuilt communication templates
          </p>

          <div
            role="group"
            aria-label="Select communication stage"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                ["resume", "Resume"],
                ["interview", "Interview"],
                ["offer", "Offer"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={templateStage === k}
                onClick={() => setTemplateStage(k)}
                className={`h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold leading-none transition-colors ${
                  templateStage === k
                    ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                    : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-4"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#DEEDFF] pb-2">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#0668E1]">
                  Connect EC Template
                </p>
                <h4 className="exo-2 text-xl font-extrabold text-[#1B1C17]">
                  {tmpl.title}
                </h4>
              </div>
              <span className="rounded-full border border-[#DEEDFF] bg-white px-2.5 py-0.5 text-sm font-bold text-[#727272]">
                Preview
              </span>
            </div>

            <div className="mt-2.5 space-y-1.5 text-sm font-medium leading-relaxed text-[#303030]">
              <p className="text-sm leading-relaxed">
                <strong className="text-[#1B1C17]">Subject:</strong>{" "}
                {tmpl.subject}
              </p>
              {tmpl.lines.map((line, i) => (
                <p key={i} className="text-sm leading-relaxed">
                  {renderHighlightedLine(line)}
                </p>
              ))}
            </div>

            <p className="mt-3 text-sm font-bold uppercase tracking-wider text-[#727272]">
              Context carried into the template
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {["Employer", "Candidate", "Role", "Reason", "Recruiter"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#B2D0F6] bg-white px-2.5 py-0.5 text-sm font-bold text-[#1B1C17]"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
        )}
      </div>

      <p className="mt-3 text-lg font-medium leading-relaxed text-[#727272]">
        Illustrative sample data and template placeholders. Analysis summarizes
        recorded outcomes; templates assist recruiter communication and do not
        send messages automatically.
      </p>
    </EmployerWidgetFrame>
  );
}

export default function EvaluatorPageClient() {
  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Evaluator · Evaluation Alignment for Employers"
        titleLine1="Evaluation,"
        titleAccent="Aligned."
        leads={[
          <p key="1" className="font-bold text-[#1B1C17]">
            Understand evaluation outcomes. Support consistent recruiter
            communication.
          </p>,
          <p key="2">
            Easy Evaluator analyzes completed resume and interview evaluations,
            reveals rejection patterns and assists recruiters with inbuilt
            templates for Resume, Interview and Offer communication.
          </p>,
        ]}
        anchorLabel="Explore evaluation alignment"
        anchorHref="#how"
        trustNote="Free account registration · Feature access depends on your plan."
        widget={<EvaluatorWidget />}
      />

      <EmployerChallengeCards
        eyebrow="The Evaluation Challenge"
        title={
          <>
            Evaluation outcomes are recorded.
            <span className="block text-[#0668E1]">
              Are the patterns and messages consistent?
            </span>
          </>
        }
        lead="A decision explains an individual application. Leadership also needs to understand how decisions accumulate, while recruiters need communication that reflects the actual stage, outcome and context."
        cards={CHALLENGE_CARDS}
        bridge="Easy Evaluator connects post-evaluation analysis with recruiter-ready communication."
      />

      <EmployerStepsSection
        eyebrow="Evaluation Alignment in Action"
        title="Analyze outcomes. Examine patterns. Support communication."
        steps={STEPS}
      />

      <section className="w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]">
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="w-full">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                What the Dashboard Reveals
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                Two analysis views.{" "}
                <span className="text-[#0668E1]">
                  One communication template library.
                </span>
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                Understand completed resume and interview decisions, examine
                recorded rejection distributions, and support consistent
                stage-specific recruiter communication.
              </p>
            </Reveal>

            <EmployerAccordionList items={DASHBOARD_VIEWS} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="evaluator" />

      <EmployerClosingSection
        eyebrow="EASY EVALUATOR · EVALUATION ALIGNMENT"
        title="Turn Evaluation Outcomes Into Clearer Decisions."
        copy="Review completed evaluations, examine rejection patterns and equip recruiters with relevant, consistent communication templates."
        principle="Understand the Outcome. Communicate with Clarity."
      />
    </EmployerPageShell>
  );
}
