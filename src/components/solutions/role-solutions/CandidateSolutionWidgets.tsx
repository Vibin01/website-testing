"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, FileText, Image as ImageIcon, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

const PREVIEW_FRAME_CLS =
  "relative mt-10 overflow-hidden rounded-lg border border-[#B2D0F6] bg-white shadow-web-medium lg:mt-0";
const PREVIEW_HEAD_CLS =
  "relative flex flex-wrap items-center justify-between gap-2 bg-white px-4 pt-3.5 pb-1 text-[#1B1C17] ";

/* ============================================================================
   1. CANDIDATE EVALUATOR WIDGET
   ============================================================================ */
const RESUME_HOLD = [
  "Promising Prospect",
  "Prioritization Review",
  "Candidate Comparison",
  "Hiring Freeze",
  "Scheduling Conflicts",
  "HR System Delay",
  "Organizational Changes",
  "Budget Approval",
  "Feedback Pending",
  "Manager Approval",
];
const RESUME_REJECT = [
  "Education Requirements",
  "Job Stability",
  "Salary Expectations",
  "Seeking Local Candidates",
  "Gaps in Employment",
  "Poor Formatting",
  "Notice Period",
  "Over Qualified",
  "Mismatched Skills",
  "Lack of Experience",
];
const INTERVIEW_HOLD = [
  "Headcount Reduction",
  "Scheduling Conflicts",
  "Requirement Changes",
  "Organizational Changes",
  "Budget Constraints",
  "Hiring Freeze",
  "Position Filled",
  "Interviewer Unavailable",
  "Technical Issues",
  "Weather Emergency",
];
const EVALUATION_REASONS = [
  "Technical Skills",
  "Presentation Skills",
  "Cultural Fit",
  "Professionalism",
  "Problem-Solving Skills",
  "Interview Responses",
  "Leadership Skills",
  "Salary Expectations",
  "Job Stability",
  "Notice Period",
];

type CandStageKey = "resume" | "interview" | "offer";

const CAND_STAGE_CONFIG: Record<
  CandStageKey,
  {
    label: string;
    company: string;
    role: string;
    statuses: string[];
    defaultStatus: string;
    reasonLabel: string;
    reasonsByStatus: Record<string, string[]>;
  }
> = {
  resume: {
    label: "Resume",
    company: "Vanguard Cognitive Labs",
    role: "Java Full Stack",
    statuses: ["On Hold", "Rejected", "Shortlisted"],
    defaultStatus: "On Hold",
    reasonLabel: "Reasons shared for this resume outcome",
    reasonsByStatus: {
      "On Hold": RESUME_HOLD,
      Rejected: RESUME_REJECT,
      Shortlisted: [],
    },
  },
  interview: {
    label: "Interview",
    company: "Silver Boat",
    role: "Test profile 1",
    statuses: [
      "On Hold",
      "Rejected",
      "Cancelled",
      "Shortlisted",
      "Interview complete",
      "To be offered",
    ],
    defaultStatus: "On Hold",
    reasonLabel: "Reasons and feedback shared for this interview outcome",
    reasonsByStatus: {
      "On Hold": INTERVIEW_HOLD,
      Cancelled: INTERVIEW_HOLD,
      Rejected: EVALUATION_REASONS,
      Shortlisted: [],
      "Interview complete": [],
      "To be offered": [],
    },
  },
  offer: {
    label: "Offer",
    company: "Silver Boat",
    role: "Test panel",
    statuses: ["On Hold", "Rejected", "Cancelled", "Confirmed"],
    defaultStatus: "On Hold",
    reasonLabel: "Reasons shared for this offer outcome",
    reasonsByStatus: {
      "On Hold": EVALUATION_REASONS,
      Rejected: EVALUATION_REASONS,
      Cancelled: EVALUATION_REASONS,
      Confirmed: [],
    },
  },
};

const CAND_STAGE_ORDER: CandStageKey[] = ["resume", "interview", "offer"];

export function CandidateEvaluatorWidget() {
  const [stage, setStage] = useState<CandStageKey>("resume");
  const [selectedStatuses, setSelectedStatuses] = useState<
    Record<CandStageKey, string>
  >({
    resume: "On Hold",
    interview: "On Hold",
    offer: "On Hold",
  });
  const [selectedReason, setSelectedReason] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const cfg = CAND_STAGE_CONFIG[stage];
  const currentStatus = selectedStatuses[stage];
  const reasons = cfg.reasonsByStatus[currentStatus] || [];

  const outcomeCopy =
    currentStatus === "On Hold"
      ? "The opportunity is paused. Review the reason shared and what may happen next."
      : currentStatus === "Rejected"
        ? "The opportunity will not progress. Shared reasons can add context to the decision."
        : currentStatus === "Cancelled"
          ? "This stage has been cancelled. Review the reason shared for the change."
          : stage === "resume" && currentStatus === "Shortlisted"
            ? "You have been shortlisted. Please wait for the interview schedule; your recruiter will share it soon."
            : stage === "interview" && currentStatus === "Shortlisted"
              ? "You have been shortlisted for the next stage. Your recruiter will share the next interview schedule soon."
              : stage === "interview" && currentStatus === "Interview complete"
                ? "Your interview is complete. The panel will review the conversation, and your recruiter will share an update when available."
                : stage === "interview" && currentStatus === "To be offered"
                  ? "The team plans to move forward with an offer. Please wait for your recruiter to contact you with the next steps."
                  : stage === "offer" && currentStatus === "Confirmed"
                    ? "Your offer will be released soon. Please wait for a call from your recruiter."
                    : "Review the status and any feedback shared for this stage.";

  const handleKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      (idx + (e.key === "ArrowRight" ? 1 : -1) + CAND_STAGE_ORDER.length) %
      CAND_STAGE_ORDER.length;
    setStage(CAND_STAGE_ORDER[nextIdx]);
    setSelectedReason("");
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <aside
      aria-label="Interactive Easy Evaluator candidate preview"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h5 font-extrabold">
          Stage outcomes and feedback
        </b>
        <span className="rounded-sm bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Evaluation stages"
        className="grid grid-cols-3 gap-1.5 border-b border-[#DEEDFF] bg-white px-2.5 py-2"
      >
        {CAND_STAGE_ORDER.map((k, idx) => {
          const isSel = stage === k;
          return (
            <button
              key={k}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSel}
              tabIndex={isSel ? 0 : -1}
              onClick={() => {
                setStage(k);
                setSelectedReason("");
              }}
              onKeyDown={(e) => handleKey(e, idx)}
              className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border h-8 sm:h-9 lg:h-10 min-h-0 text-lg font-bold leading-none transition-colors sm:text-lg ${isSel
                ? "border-[#0668E1] bg-[#0668E1] text-white"
                : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#0668E1] hover:text-[#0668E1]"
                }`}
            >
              {CAND_STAGE_CONFIG[k].label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="space-y-2 p-[clamp(12px,calc(18/1920*100vw),18px)]"
      >
        <div className="flex items-start justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5">
          <div>
            <div className="text-sm font-bold tracking-wider text-[#0668E1]">
              {cfg.company}
            </div>
            <div className="mt-0.5 text-base font-extrabold leading-snug text-[#1B1C17]">
              {cfg.role}
            </div>
            <div className="mt-0.5 text-sm font-medium text-[#525252]">
              {cfg.label} stage
            </div>
          </div>
          <div className="shrink-0 text-right">
            <span className="block text-sm font-bold text-[#0668E1]">
              {currentStatus}
            </span>
            <span className="mt-1 block text-sm font-bold uppercase tracking-wider text-[#727272]">
              Outcome
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-lg font-semibold text-[#525252]">
          <span>Current stage outcome</span>
          <b className="text-[#1B1C17]">{currentStatus}</b>
        </div>

        <p className="min-h-[2.8em] text-lg font-medium text-[#525252]">
          {reasons.length > 0 ? outcomeCopy : "Select an outcome below to preview its status context."}
        </p>

        <div>
          <div className="flex items-center justify-between text-lg">
            <strong className="text-xl text-[#1B1C17]">Stage outcome</strong>
            <span className="text-[#727272]">
              Choose to view relevant context
            </span>
          </div>
          <div
            role="group"
            aria-label={`${cfg.label} outcomes`}
            className="mt-1.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1"
          >
            {cfg.statuses.map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={currentStatus === st}
                onClick={() => {
                  setSelectedStatuses((prev) => ({ ...prev, [stage]: st }));
                  setSelectedReason("");
                }}
                className={`card-hover-shadow inline-flex h-9 min-h-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold ${currentStatus === st
                  ? "border-[#0668E1] bg-[#0668E1] text-white"
                  : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6]"
                  }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[214px]">
          {reasons.length > 0 ? (
            <div className="space-y-2 rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-3">
              <div className="flex items-center justify-between text-lg">
                <strong className="text-[#1B1C17]">{cfg.reasonLabel}</strong>
                <span className="font-bold text-[#0668E1]">
                  {reasons.length} reasons
                </span>
              </div>
              <div
                role="group"
                aria-label={cfg.reasonLabel}
                className="flex max-h-36 flex-wrap gap-1 overflow-y-auto pr-1"
              >
                {reasons.map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={selectedReason === r}
                    onClick={() => setSelectedReason(r)}
                    className={`card-hover-shadow inline-flex h-8 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2.5 text-lg font-semibold leading-none ${selectedReason === r
                      ? "border-[#0668E1] bg-[#0668E1] text-white"
                      : "border-[#DEEDFF] bg-white text-[#303030] hover:border-[#B2D0F6]"
                      }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="text-lg font-medium text-[#525252]">
                Select a reason to preview the context a candidate may receive.
                Actual feedback depends on the opportunity.
              </p>
            </div>
          ) : (
            <div className="rounded-sm border border-[#B2D0F6] bg-[#EEF6FF] p-3 text-lg font-semibold text-[#1B1C17]">
              <strong className="mb-1 block text-[#0668E1]">
                What happens next
              </strong>
              {outcomeCopy}
            </div>
          )}
        </div>

        <p className="text-lg font-medium text-[#727272]">
          Illustrative example · No candidate data or feedback is submitted.
        </p>
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative preview · No candidate data or messages are sent.
      </div>
    </aside>
  );
}

/* ============================================================================
   2. CANDIDATE FACILITATOR WIDGET
   ============================================================================ */
interface OfferItem {
  id: string;
  company: string;
  role: string;
  status: string;
  decisionDays: number;
  joiningDays: number;
  mode: string;
}

const INITIAL_OFFERS: OfferItem[] = [
  {
    id: "silver",
    company: "Silver Boat",
    role: "React Developer",
    status: "Offer received",
    decisionDays: 3,
    joiningDays: 21,
    mode: "Chennai · Hybrid",
  },
  {
    id: "northstar",
    company: "Northstar Labs",
    role: "UX Designer",
    status: "Offer received",
    decisionDays: 5,
    joiningDays: 28,
    mode: "Bengaluru · On-site",
  },
  {
    id: "vertex",
    company: "Vertex Systems",
    role: "Data Analyst",
    status: "Offer received",
    decisionDays: 7,
    joiningDays: 35,
    mode: "Online · Remote",
  },
];

export function CandidateFacilitatorWidget() {
  const [step, setStep] = useState(0);
  const [offers, setOffers] = useState<OfferItem[]>(INITIAL_OFFERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [response, setResponse] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [chatDraft, setChatDraft] = useState("");
  const [chatPreview, setChatPreview] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<
    null | "guide" | "image" | "video"
  >(null);
  const [dialogAsset, setDialogAsset] = useState<
    null | "guide" | "image" | "video"
  >(null);
  const [declinedNotice, setDeclinedNotice] = useState(false);
  const [baseDateMs, setBaseDateMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const now = Date.now();
    setBaseDateMs(now);
    setNowMs(now);
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const formatOffsetDate = (days: number) => {
    if (!baseDateMs) return `In ${days} days`;
    const d = new Date(baseDateMs + days * 86400000);
    return d.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const current = offers.find((o) => o.id === selectedId) || offers[0];
  const compOffer =
    offers.find((o) => o.id !== selectedId && o.status !== "Declined") ||
    offers.find((o) => o.id !== selectedId) ||
    offers[0];

  const isStepEnabled = (i: number) =>
    i === 0 ||
    (i === 1 && selectedId !== null && current.status !== "Declined") ||
    (i === 2 && response === "Evaluate") ||
    (i === 3 && accepted);

  const handleReset = () => {
    setOffers(INITIAL_OFFERS.map((o) => ({ ...o })));
    setStep(0);
    setSelectedId(null);
    setResponse("");
    setAccepted(false);
    setChatDraft("");
    setChatPreview(false);
    setSelectedAsset(null);
    setDeclinedNotice(false);
  };

  const handleOfferDecision = (choice: "Accept" | "Evaluate" | "Decline") => {
    setResponse(choice);
    if (choice === "Accept") {
      setOffers((prev) =>
        prev.map((o) =>
          o.id === current.id ? { ...o, status: "Accepted" } : o
        )
      );
      setAccepted(true);
      setStep(3);
    } else if (choice === "Evaluate") {
      setOffers((prev) =>
        prev.map((o) =>
          o.id === current.id ? { ...o, status: "Under evaluation" } : o
        )
      );
      setAccepted(false);
      setChatDraft("");
      setChatPreview(false);
      setStep(2);
    } else {
      setOffers((prev) =>
        prev.map((o) =>
          o.id === current.id ? { ...o, status: "Declined" } : o
        )
      );
      setAccepted(false);
      setSelectedId(null);
      setDeclinedNotice(true);
      setStep(0);
    }
  };

  const stepTabs = ["Organize", "Respond", "Clarify", "Continue"];
  const remaining =
    baseDateMs && nowMs
      ? Math.max(0, baseDateMs + current.joiningDays * 86400000 - nowMs)
      : current.joiningDays * 86400000;
  const cdDays = Math.floor(remaining / 86400000);
  const cdHours = Math.floor((remaining % 86400000) / 3600000);
  const cdMins = Math.floor((remaining % 3600000) / 60000);
  const cdSecs = Math.floor((remaining % 60000) / 1000);

  const handleTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    let n = i;
    do {
      n = (n + dir + stepTabs.length) % stepTabs.length;
    } while (!isStepEnabled(n) && n !== i);
    if (isStepEnabled(n)) {
      setStep(n);
      tabRefs.current[n]?.focus();
    }
  };

  return (
    <>
      <aside
        aria-label="Interactive Easy Facilitator candidate preview"
        className={PREVIEW_FRAME_CLS}
      >
        <div className={PREVIEW_HEAD_CLS}>
          <b className="exo-2 text-h5 font-extrabold">
            Offer response and joining preview
          </b>
          <span className="rounded-sm bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1]">
            Interactive preview
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Offer-to-joining steps"
          className="grid grid-cols-4 gap-1.5 border-b border-[#DEEDFF] bg-white px-2.5 py-2"
        >
          {stepTabs.map((lbl, i) => {
            const enabled = isStepEnabled(i);
            const sel = step === i;
            return (
              <button
                key={lbl}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                disabled={!enabled}
                aria-selected={sel}
                tabIndex={sel ? 0 : -1}
                onClick={() => enabled && setStep(i)}
                onKeyDown={(e) => handleTabKey(e, i)}
                className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border h-8 sm:h-9 lg:h-10 min-h-0 text-lg font-bold leading-none transition-colors disabled:cursor-not-allowed disabled:opacity-45 sm:text-lg ${sel
                  ? "border-[#0668E1] bg-[#0668E1] text-white"
                  : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#0668E1] hover:text-[#0668E1]"
                  }`}
              >
                {lbl}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-live="polite"
          className="space-y-2 p-[clamp(12px,calc(18/1920*100vw),18px)]"
        >
          {step === 0 && (
            <>
              <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
                Your offers
              </span>
              <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                Bring every offer into view.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Select an offer to see its decision time, key details, and next
                response.
              </p>

              <div className="grid gap-2">
                {offers.map((o) => {
                  const isDeclined = o.status === "Declined";
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={isDeclined}
                      onClick={() => {
                        setSelectedId(o.id);
                        setResponse("");
                        setAccepted(false);
                        setChatDraft("");
                        setChatPreview(false);
                        setStep(1);
                      }}
                      className="card-hover-shadow flex w-full cursor-pointer flex-col rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5 text-left transition-shadow hover:shadow-web-medium disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <span className="flex w-full items-center justify-between text-sm font-bold tracking-wider text-[#0668E1]">
                        <span>{o.company}</span>
                        <span className="text-sm font-semibold text-[#525252]">
                          {o.status}
                        </span>
                      </span>
                      <span className="mt-0.5 text-base font-extrabold leading-snug text-[#1B1C17]">
                        {o.role}
                      </span>
                      <span className="mt-0.5 flex flex-wrap gap-3 text-sm font-medium text-[#525252]">
                        <span>
                          Decision by <b>{formatOffsetDate(o.decisionDays)}</b>
                        </span>
                        <span>
                          Joining <b>{formatOffsetDate(o.joiningDays)}</b>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className={`rounded-sm border px-3 py-2 text-lg font-semibold ${declinedNotice
                  ? "border-[#F59E0B]/40 bg-[#E17F06]/10 text-[#895400]"
                  : "border-[#DEEDFF] bg-[#F2F8FF] text-[#303030]"
                  }`}
              >
                {declinedNotice
                  ? "Your decline was recorded in this preview. Choose another offer or reset the example."
                  : "Select an offer to continue. Offer dates in this preview update relative to today."}
              </div>

              {declinedNotice && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="card-hover-shadow h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 text-lg font-bold leading-none text-[#0668E1] shadow-none! transition-colors hover:border-[#0668E1] hover:bg-[#EEF6FF] hover:shadow-none!"
                >
                  Reset preview
                </button>
              )}
            </>
          )}

          {step === 1 && (
            <>
              <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
                Respond to this offer
              </span>
              <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                Make your current intent visible.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Choose the response that reflects where you are with this offer.
              </p>

              <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5">
                <div className="flex items-center justify-between text-sm font-bold tracking-wider text-[#0668E1]">
                  <span>{current.company}</span>
                  <span className="text-sm font-semibold text-[#525252]">
                    {current.status}
                  </span>
                </div>
                <div className="mt-0.5 text-base font-extrabold leading-snug text-[#1B1C17]">
                  {current.role}
                </div>
                <div className="mt-0.5 flex flex-wrap gap-3 text-sm font-medium text-[#525252]">
                  <span>
                    Decision by <b>{formatOffsetDate(current.decisionDays)}</b>
                  </span>
                  <span>
                    Joining <b>{formatOffsetDate(current.joiningDays)}</b>
                  </span>
                  <span>{current.mode}</span>
                </div>
              </div>

              <div
                role="group"
                aria-label="Offer response"
                className="grid grid-cols-3 gap-2"
              >
                <button
                  type="button"
                  onClick={() => handleOfferDecision("Accept")}
                  className="card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#0668E1] bg-[#0668E1] px-3 text-lg font-bold leading-none text-white shadow-none! transition-colors hover:bg-[#0558BF] hover:shadow-none!"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => handleOfferDecision("Evaluate")}
                  className="card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 text-lg font-bold leading-none text-[#0668E1] shadow-none! transition-colors hover:border-[#0668E1] hover:bg-[#EEF6FF] hover:shadow-none!"
                >
                  Evaluate
                </button>
                <button
                  type="button"
                  onClick={() => handleOfferDecision("Decline")}
                  className="card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#DEEDFF] bg-white px-3 text-lg font-bold leading-none text-[#525252] shadow-none! transition-colors hover:border-[#A83D35] hover:text-[#A83D35] hover:shadow-none!"
                >
                  Decline
                </button>
              </div>

              <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5 text-lg font-medium text-[#525252]">
                Choose Accept to continue to joining, Evaluate to compare and
                clarify, or Decline to return to your offers.
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
                Compare and clarify
              </span>
              <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                Ask the recruiter before you decide.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Compare this offer with another opportunity, then prepare a
                question for recruiter chat.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-lg">
                <div className="rounded-sm border border-[#0668E1] bg-[#EEF6FF] p-2.5 space-y-0.5">
                  <strong className="block text-[#0668E1]">
                    {current.company} · Selected
                  </strong>
                  <span className="block font-bold text-[#1B1C17]">
                    {current.role}
                  </span>
                  <span className="block text-[#525252]">
                    Decision by · {formatOffsetDate(current.decisionDays)}
                  </span>
                  <span className="block text-[#525252]">
                    Joining · {formatOffsetDate(current.joiningDays)}
                  </span>
                  <span className="block text-[#525252]">{current.mode}</span>
                </div>
                <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5 space-y-0.5">
                  <strong className="block text-[#525252]">
                    {compOffer.company}
                  </strong>
                  <span className="block font-bold text-[#1B1C17]">
                    {compOffer.role}
                  </span>
                  <span className="block text-[#525252]">
                    Decision by · {formatOffsetDate(compOffer.decisionDays)}
                  </span>
                  <span className="block text-[#525252]">
                    Joining · {formatOffsetDate(compOffer.joiningDays)}
                  </span>
                  <span className="block text-[#525252]">{compOffer.mode}</span>
                </div>
              </div>

              <div className="rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3 space-y-2">
                <div className="flex items-center justify-between text-lg font-bold">
                  <span className="text-xl text-[#0668E1]">Connect EC Chat</span>
                  <small className="text-[#727272]">
                    Recruiter · {current.company}
                  </small>
                </div>

                {chatPreview && chatDraft.trim() ? (
                  <div className="rounded-sm border border-[#0668E1] bg-[#0668E11A] p-2.5 text-lg">
                    <b className="block text-[#0668E1]">
                      You · Message preview
                    </b>
                    <span className="text-[#1B1C17]">{chatDraft}</span>
                  </div>
                ) : (
                  <p className="text-lg text-[#727272]">
                    Choose a prompt or write a question about this offer.
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {[
                    [
                      "Hybrid Work",
                      "Could you clarify the hybrid work policy for this role, including how many days are expected in the office each week?",
                    ],
                    [
                      "Employee Benefits",
                      "Could you share details of the employee benefits offered for this role, particularly health insurance, leave and other key benefits?",
                    ],
                    [
                      "Career Growth",
                      "Could you explain the learning, development and career progression opportunities available in this role?",
                    ],
                  ].map(([lbl, text]) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => {
                        setChatDraft(text);
                        setChatPreview(false);
                      }}
                      className="cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-2 py-1 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <label
                  htmlFor="chatDraft"
                  className="block text-lg font-bold text-[#525252]"
                >
                  Your message to the recruiter
                </label>
                <textarea
                  id="chatDraft"
                  rows={2}
                  value={chatDraft}
                  onChange={(e) => {
                    setChatDraft(e.target.value);
                    setChatPreview(false);
                  }}
                  placeholder="Choose a prompt or write your question…"
                  className="w-full rounded-sm border border-[#DEEDFF] bg-white p-2 text-lg text-[#1B1C17] outline-none focus:border-[#0668E1]"
                />
                <button
                  type="button"
                  onClick={() => chatDraft.trim() && setChatPreview(true)}
                  className="cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 py-1.5 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
                >
                  Preview chat message
                </button>
              </div>

              {chatPreview && (
                <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3 py-2 text-lg text-[#525252]">
                  This preview does not send a message. Use Connect EC Chat to
                  clarify details with the recruiter.
                </div>
              )}

              <div>
                <div className="text-lg font-bold text-[#1B1C17]">
                  Your decision
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleOfferDecision("Accept")}
                    className="card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#0668E1] bg-[#0668E1] px-3 text-lg font-bold leading-none text-white shadow-none! transition-colors hover:bg-[#0558BF] hover:shadow-none!"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOfferDecision("Decline")}
                    className="card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#DEEDFF] bg-white px-3 text-lg font-bold leading-none text-[#525252] shadow-none! transition-colors hover:border-[#A83D35] hover:text-[#A83D35] hover:shadow-none!"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <span className="block text-lg font-bold tracking-wider text-[#19734A]">
                Accepted · Your joining journey
              </span>
              <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                Stay connected as you prepare to join.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Review post-offer welcome content and keep your joining date in
                view.
              </p>

              <div className="rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-3 text-center">
                <strong className="block text-lg font-bold text-[#0668E1]">
                  Joining date · {formatOffsetDate(current.joiningDays)}
                </strong>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {[
                    [String(cdDays), "Days"],
                    [String(cdHours).padStart(2, "0"), "Hours"],
                    [String(cdMins).padStart(2, "0"), "Mins"],
                    [String(cdSecs).padStart(2, "0"), "Secs"],
                  ].map(([v, l]) => (
                    <span
                      key={l}
                      className="rounded-sm border border-[#DEEDFF] bg-white py-1.5"
                    >
                      <b className="exo-2 block text-base font-extrabold text-[#1B1C17]">
                        {v}
                      </b>
                      <small className="text-lg font-semibold text-[#525252]">
                        {l}
                      </small>
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-lg font-bold text-[#1B1C17]">
                Welcome Message · Post-offer resources
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ["guide", "Joining guide", "Document"],
                    ["image", "Meet the team", "Image"],
                    ["video", "Welcome message", "Video"],
                  ] as const
                ).map(([k, title, kind]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setSelectedAsset(k);
                      setDialogAsset(k);
                    }}
                    className="flex cursor-pointer flex-col items-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#DEEDFF] bg-[#F8FBFF] p-2.5 text-center text-lg hover:border-[#0668E1]"
                  >
                    <span className="mb-1 text-[#0668E1]">
                      {k === "guide" ? (
                        <FileText className="size-4" />
                      ) : k === "image" ? (
                        <ImageIcon className="size-4" />
                      ) : (
                        <Play className="size-4" />
                      )}
                    </span>
                    <b className="text-[#1B1C17]">{title}</b>
                    <small className="text-lg text-[#727272]">{kind}</small>
                  </button>
                ))}
              </div>

              <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5 text-lg font-medium text-[#525252]">
                {selectedAsset
                  ? `Opened: ${{
                    guide: "Joining guide · PDF",
                    image: "Meet the team · Image",
                    video: "Welcome message · Video",
                  }[selectedAsset]
                  }. Sample preview only.`
                  : "Select a resource to preview the document, image, or video format."}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="card-hover-shadow h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 text-lg font-bold leading-none text-[#0668E1] shadow-none! transition-colors hover:border-[#0668E1] hover:bg-[#EEF6FF] hover:shadow-none!"
              >
                Reset preview
              </button>
            </>
          )}
        </div>

        <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
          Sample offers and welcome resources · Nothing is sent or changed.
        </div>
      </aside>

      <Dialog
        open={Boolean(dialogAsset)}
        onOpenChange={(open) => !open && setDialogAsset(null)}
      >
        <DialogContent className="max-w-[440px] rounded-md border border-[#B2D0F6] bg-white p-5">
          <DialogTitle className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
            {dialogAsset === "guide"
              ? "Joining Guide"
              : dialogAsset === "image"
                ? "Meet the Team"
                : "Welcome from the Team"}
          </DialogTitle>
          <p className="text-lg font-bold uppercase tracking-wider text-[#0668E1]">
            {dialogAsset === "guide"
              ? "Document · PDF"
              : dialogAsset === "image"
                ? "Image · JPG / PNG"
                : "Video · MP4"}
          </p>
          <div className="mt-3 flex h-32 flex-col items-center justify-center rounded-md border border-[#DEEDFF] bg-[#F2F8FF] text-[#0668E1]">
            {dialogAsset === "guide" ? (
              <FileText className="size-8" />
            ) : dialogAsset === "image" ? (
              <ImageIcon className="size-8" />
            ) : (
              <Play className="size-8" />
            )}
            <span className="mt-2 text-lg font-bold text-[#1B1C17]">
              Sample welcome resource preview
            </span>
          </div>
          <p className="mt-2 text-lg font-medium leading-relaxed text-[#525252]">
            This illustrates how post-offer content may appear in document,
            image, or video format. No real file is attached in this preview.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================================
   3. CANDIDATE REVIEWER WIDGET
   ============================================================================ */
export function CandidateReviewerWidget() {
  const [mode, setMode] = useState<"without" | "with">("without");
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <aside
      aria-label="Interactive reviewer comparison"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h5 font-extrabold">
          Explore the difference insight can make
        </b>
        <span className="rounded-sm bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      <div className="space-y-2 p-[clamp(12px,calc(18/1920*100vw),18px)]">
        <div
          role="group"
          aria-label="Reviewer comparison"
          className="grid grid-cols-2 gap-1.5"
        >
          {(
            [
              ["without", "Without Reviewer"],
              ["with", "With Reviewer"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                setChatOpen(false);
              }}
              className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border h-8 sm:h-9 lg:h-10 min-h-0 px-3 text-lg font-bold leading-none transition-colors sm:text-lg ${mode === m
                ? "border-[#0668E1] bg-[#0668E1] text-white"
                : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6] hover:text-[#0668E1]"
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="min-h-[290px]">
          {mode === "without" ? (
            <div className="space-y-2.5">
              <span className="block text-lg font-bold tracking-wider text-[#E17F06]">
                Insight without verified context
              </span>
              <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                You find reviews. The source is hard to assess.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Interview information may be scattered across public sites and
                disconnected conversations.
              </p>

              <div className="rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <b className="text-xl font-extrabold text-[#1B1C17]">
                    Employer interview review
                  </b>
                  <span className="rounded-full bg-[#E17F06]/10 px-2.5 py-0.5 text-lg font-bold text-[#E17F06]">
                    Source unclear
                  </span>
                </div>
                <div className="text-lg text-[#727272]">
                  Role context may be missing · Review date may be unclear
                </div>

                {[
                  "Did this reviewer personally take part in this employer’s interview process?",
                  "Does this insight reflect the specific role, team, and interview you are preparing for?",
                  "Can you ask the reviewer what the review leaves unanswered?",
                ].map((q) => (
                  <div
                    key={q}
                    className="flex items-start gap-2 rounded-sm border border-[#DEEDFF] bg-white p-2 text-lg font-medium text-[#303030]"
                  >
                    <b className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E17F06]/10 text-[#E17F06]">
                      ?
                    </b>
                    <span>{q}</span>
                  </div>
                ))}
              </div>

              <p className="text-lg font-medium text-[#727272]">
                You can find information, but assessing whether it applies to
                your interview may take more work.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
                Insight with Easy Reviewer
              </span>
              <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                Assess the experience before you prepare.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Explore employer insight with verified participation and role
                context connected to the experience.
              </p>

              <article className="rounded-md border border-[#B2D0F6] bg-[#F2F8FF] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <b className="text-xl font-extrabold text-[#1B1C17]">
                    Verified interview experience
                  </b>
                  <span className="rounded-full bg-[#E8F7EF] px-2.5 py-0.5 text-lg font-bold text-[#19734A]">
                    ✓ Verified participant
                  </span>
                </div>
                <div className="text-lg font-semibold text-[#0668E1]">
                  Role and department context · First-hand candidate insight
                </div>
                <p className="text-lg font-medium leading-relaxed text-[#303030]">
                  Review interview structure, typical question themes, and
                  candidate experience together. Use the context to decide what
                  is relevant to your preparation.
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {[
                    "Interview structure",
                    "Question themes",
                    "Candidate experience",
                    "One verified review per candidate",
                    "Current employer insight",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#E5F1FF] px-4 py-1.5 text-sm font-bold text-[#0668E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1 text-lg">
                  <div className="rounded-sm border border-[#DEEDFF] bg-white p-2.5">
                    <small className="block text-lg font-bold uppercase text-[#727272]">
                      Credibility signal
                    </small>
                    <b className="text-[#1B1C17]">Alignment Score</b>
                  </div>
                  <div className="rounded-sm border border-[#DEEDFF] bg-white p-2.5">
                    <small className="block text-lg font-bold uppercase text-[#727272]">
                      Participation
                    </small>
                    <b className="text-[#1B1C17]">Alignment Badge</b>
                  </div>
                </div>
              </article>

              <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-lg">
                  <span className="font-extrabold text-[#1B1C17]">
                    Easy Reviewer · Real-time candidate chat
                  </span>
                  <button
                    type="button"
                    aria-expanded={chatOpen}
                    onClick={() => setChatOpen((p) => !p)}
                    className="card-hover-shadow h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#0668E1] bg-[#0668E1] px-3 text-lg font-bold leading-none text-white shadow-none! transition-colors hover:bg-[#0558BF] hover:shadow-none!"
                  >
                    {chatOpen ? "Close preview" : "Preview real-time chat"}
                  </button>
                </div>

                {chatOpen ? (
                  <div className="mt-2.5 rounded-sm border border-[#B2D0F6] bg-white p-2.5 text-lg leading-relaxed text-[#303030]">
                    <b className="text-[#0668E1]">Example question:</b> “What
                    should I focus on when preparing for this interview?”
                    <br />
                    <br />
                    This preview demonstrates the flow. In Connect EC, Easy
                    Reviewer supports real-time chat with verified candidates.
                  </div>
                ) : (
                  <p className="mt-1.5 text-lg text-[#525252]">
                    Ask a verified candidate directly when you need more
                    context.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative preview · Sample review and conversation. Use Connect EC
        for verified employer insight and real-time candidate chat.
      </div>
    </aside>
  );
}

/* ============================================================================
   4. CANDIDATE SCHEDULER WIDGET
   ============================================================================ */
interface CandInvite {
  id: string;
  company: string;
  role: string;
  offsetDays: number;
  time: string;
  updatedTime: string;
  location: string;
  response?: "Accepted" | "Declined" | "Reschedule requested";
  clarification?: string;
  scheduleChanged?: boolean;
  updateReviewed?: boolean;
}

const INITIAL_INVITES: CandInvite[] = [
  {
    id: "silver",
    company: "Silver Boat",
    role: "React developer",
    offsetDays: 3,
    time: "4:29 PM",
    updatedTime: "5:00 PM",
    location: "Chennai",
  },
  {
    id: "northstar",
    company: "Northstar Labs",
    role: "UX Designer",
    offsetDays: 6,
    time: "11:00 AM",
    updatedTime: "11:30 AM",
    location: "Online",
  },
  {
    id: "vertex",
    company: "Vertex Systems",
    role: "Data Analyst",
    offsetDays: 9,
    time: "2:15 PM",
    updatedTime: "3:00 PM",
    location: "Bengaluru",
  },
];

export function CandidateSchedulerWidget() {
  const [step, setStep] = useState(0);
  const [invites, setInvites] = useState<CandInvite[]>(INITIAL_INVITES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [decision, setDecision] = useState("");
  const [clarification, setClarification] = useState("");
  const [declineNotice, setDeclineNotice] = useState("");
  const [baseDateMs, setBaseDateMs] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setBaseDateMs(Date.now());
  }, []);

  const formatInviteDate = (offset: number, t: string) => {
    if (!baseDateMs) return `Day +${offset} · ${t}`;
    const d = new Date(baseDateMs + offset * 86400000);
    return `${d.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    })} · ${t}`;
  };

  const current = invites.find((x) => x.id === selectedId) || invites[0];
  const allDeclined = invites.every((x) => x.response === "Declined");

  const canVisit = (n: number) =>
    n === 0 ||
    (n === 1 && !!selectedId && !current.response) ||
    (n === 2 &&
      !!selectedId &&
      ["Accept", "Reschedule"].includes(decision)) ||
    (n === 3 &&
      !!selectedId &&
      ["Accept", "Reschedule"].includes(decision) &&
      !!clarification);

  const goTo = (target: number) => {
    if (!canVisit(target)) return;
    if (target === 3 && !current.scheduleChanged) {
      setInvites((prev) =>
        prev.map((x) =>
          x.id === current.id
            ? { ...x, scheduleChanged: true, updateReviewed: false }
            : x
        )
      );
    }
    setStep(target);
  };

  const responseFor = (item: CandInvite) =>
    item.scheduleChanged
      ? item.response === "Accepted"
        ? "Accepted · Updated"
        : "Reschedule · Updated"
      : item.response || "Response needed";

  const handleReset = () => {
    setInvites(INITIAL_INVITES.map((x) => ({ ...x })));
    setStep(0);
    setSelectedId(null);
    setDecision("");
    setClarification("");
    setDeclineNotice("");
  };

  const stepTabs = ["Organize", "Respond", "Clarify", "Adapt"];

  const handleKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    let i = step;
    for (let k = 0; k < stepTabs.length; k++) {
      i = (i + dir + stepTabs.length) % stepTabs.length;
      if (canVisit(i)) {
        goTo(i);
        tabRefs.current[i]?.focus();
        break;
      }
    }
  };

  return (
    <aside
      aria-label="Interactive Easy Scheduler candidate preview"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h5 font-extrabold">
          Interview coordination preview
        </b>
        <span className="rounded-sm bg-[#EEF6FF] px-3 py-1 text-sm font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Candidate interview flow"
        className="grid grid-cols-4 gap-1.5 border-b border-[#DEEDFF] bg-white px-2.5 py-2"
      >
        {stepTabs.map((lbl, i) => {
          const enabled = canVisit(i);
          const sel = step === i;
          return (
            <button
              key={lbl}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              disabled={!enabled}
              aria-selected={sel}
              tabIndex={sel ? 0 : -1}
              onClick={() => goTo(i)}
              onKeyDown={handleKey}
              className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border h-8 sm:h-9 lg:h-10 min-h-0 px-1 text-lg font-bold leading-none transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${sel
                ? "border-[#0668E1] bg-[#0668E1] text-white"
                : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#0668E1] hover:text-[#0668E1]"
                }`}
            >
              {lbl}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="space-y-2 p-[clamp(12px,calc(18/1920*100vw),18px)]"
      >
        {step === 0 && (
          <>
            <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
              Your upcoming interviews
            </span>
            <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
              Choose an invitation to review.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              Dates, times, response status, and next steps stay with each
              opportunity.
            </p>

            <div className="grid gap-2">
              {invites.map((item) => {
                const disabled = item.response === "Declined";
                const displayedDate = formatInviteDate(
                  item.offsetDays,
                  item.scheduleChanged ? item.updatedTime : item.time
                );
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={disabled}
                    aria-pressed={selectedId === item.id}
                    onClick={() => {
                      if (disabled) return;
                      setSelectedId(item.id);
                      setDeclineNotice("");
                      if (
                        item.response === "Accepted" ||
                        item.response === "Reschedule requested"
                      ) {
                        setDecision(
                          item.response === "Accepted" ? "Accept" : "Reschedule"
                        );
                        setClarification(item.clarification || "");
                        setStep(item.scheduleChanged ? 3 : 2);
                      } else {
                        setDecision("");
                        setClarification("");
                        setStep(1);
                      }
                    }}
                    className={`card-hover-shadow flex w-full cursor-pointer items-start justify-between gap-2 rounded-sm border p-2.5 text-left transition-shadow disabled:cursor-not-allowed disabled:opacity-50 ${selectedId === item.id
                      ? "border-[#0668E1] bg-[#EEF6FF] hover:shadow-web-medium"
                      : "border-[#DEEDFF] bg-[#F8FBFF] hover:shadow-web-medium"
                      }`}
                  >
                    <div>
                      <div className="text-sm font-bold tracking-wider text-[#0668E1]">
                        Interview invitation · {item.company}
                      </div>
                      <div className="mt-0.5 text-base font-extrabold leading-snug text-[#1B1C17]">
                        {item.role}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-[#525252]">
                        {displayedDate} · {item.location}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5 text-right">
                      <span className="text-sm font-semibold text-[#525252]">
                        {responseFor(item)}
                      </span>
                      {disabled ? (
                        <span className="text-sm font-bold text-[#727272]">
                          Closed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-sm border border-[#0668E1] bg-white px-3 py-1.5 text-sm font-bold text-[#0668E1]">
                          <span>
                            {item.scheduleChanged
                              ? "Open update"
                              : "Review invitation"}
                          </span>
                          <ArrowRight
                            className="size-4 shrink-0"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              role="status"
              className={`rounded-sm border px-3 py-2 text-lg font-semibold ${allDeclined
                ? "border-[#F59E0B]/40 bg-[#E17F06]/10 text-[#895400]"
                : "border-[#DEEDFF] bg-[#F2F8FF] text-[#303030]"
                }`}
            >
              {allDeclined
                ? "All three invitations are declined. Reset the preview to start again."
                : declineNotice || "Select an invitation to continue."}
            </div>

            {allDeclined && (
              <button
                type="button"
                onClick={handleReset}
                className="card-hover-shadow h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#0668E1] bg-[#0668E1] px-3 text-lg font-bold leading-none text-white shadow-none! transition-colors hover:bg-[#0558BF] hover:shadow-none!"
              >
                Reset invitations and start again
              </button>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
              Respond to the invitation
            </span>
            <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
              Make your decision clear.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              Choose the response that reflects your plans. Reschedule is
              available once for an emergency.
            </p>

            <div className="flex items-start justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5 text-left">
              <div>
                <div className="text-sm font-bold tracking-wider text-[#0668E1]">
                  Interview invitation · {current.company}
                </div>
                <div className="mt-0.5 text-base font-extrabold leading-snug text-[#1B1C17]">
                  {current.role}
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#525252]">
                  {formatInviteDate(current.offsetDays, current.time)} ·{" "}
                  {current.location}
                </div>
              </div>
              <span className="shrink-0 text-sm font-semibold text-[#525252]">
                {responseFor(current)}
              </span>
            </div>

            <div
              role="group"
              aria-label="Choose an interview response"
              className="flex flex-wrap gap-2"
            >
              {(["Accept", "Decline", "Reschedule"] as const).map((dec) => (
                <button
                  key={dec}
                  type="button"
                  onClick={() => {
                    setDecision(dec);
                    const nextResp =
                      dec === "Decline"
                        ? "Declined"
                        : dec === "Reschedule"
                          ? "Reschedule requested"
                          : "Accepted";
                    setInvites((prev) =>
                      prev.map((x) =>
                        x.id === current.id
                          ? {
                            ...x,
                            response: nextResp,
                            clarification: "",
                            updateReviewed: false,
                          }
                          : x
                      )
                    );
                    if (dec === "Decline") {
                      setDeclineNotice(
                        `${current.company} · ${current.role} marked Declined and closed. No schedule change will be applied to this invitation.`
                      );
                      setSelectedId(null);
                      setClarification("");
                      setStep(0);
                    } else {
                      setClarification("");
                      setStep(2);
                    }
                  }}
                  className={`card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 cursor-pointer items-center justify-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold leading-none shadow-none! transition-colors hover:shadow-none! ${dec === "Accept"
                    ? "border-[#0668E1] bg-[#0668E1] text-white hover:bg-[#0558BF]"
                    : "border-[#B2D0F6] bg-white text-[#1B1C17] hover:border-[#0668E1] hover:bg-[#EEF6FF]"
                    }`}
                >
                  {dec}
                </button>
              ))}
            </div>

            <p className="text-lg font-medium text-[#525252]">
              Declining closes this invitation. Accepting or requesting a
              reschedule continues to clarification.
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
              Clarify this interview
            </span>
            <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
              Keep questions connected to the invitation.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              Choose a detail to clarify with the recruiter about your selected
              interview.
            </p>

            <div className="flex items-start justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5 text-left">
              <div>
                <div className="text-sm font-bold tracking-wider text-[#0668E1]">
                  Interview invitation · {current.company}
                </div>
                <div className="mt-0.5 text-base font-extrabold leading-snug text-[#1B1C17]">
                  {current.role}
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#525252]">
                  {formatInviteDate(current.offsetDays, current.time)} ·{" "}
                  {current.location}
                </div>
              </div>
              <span className="shrink-0 text-sm font-semibold text-[#525252]">
                {responseFor(current)}
              </span>
            </div>

            <div
              role="group"
              aria-label="Choose a sample clarification"
              className="flex flex-wrap gap-1.5"
            >
              {[
                "Confirm interview format",
                "Ask about location",
                "Check interview time",
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  aria-pressed={clarification === q}
                  onClick={() => {
                    setClarification(q);
                    setInvites((prev) =>
                      prev.map((x) =>
                        x.id === current.id ? { ...x, clarification: q } : x
                      )
                    );
                  }}
                  className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2.5 py-1.5 text-lg font-bold ${clarification === q
                    ? "border-[#0668E1] bg-[#0668E1] text-white"
                    : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#B2D0F6]"
                    }`}
                >
                  {q}
                </button>
              ))}
            </div>

            {clarification ? (
              <>
                <div
                  role="status"
                  className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3 py-2 text-lg font-medium text-[#303030]"
                >
                  “{clarification}” is linked to {current.company} ·{" "}
                  {current.role}. This preview does not send a message.
                </div>
                <button
                  type="button"
                  onClick={() => goTo(3)}
                  className="card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#0668E1] bg-[#0668E1] px-3 text-lg font-bold leading-none text-white shadow-none! transition-colors hover:bg-[#0558BF] hover:shadow-none!"
                >
                  <span>Show recruiter’s schedule change</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </button>
              </>
            ) : (
              <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3 py-2 text-lg font-medium text-[#525252]">
                Choose a question to continue. Adapt unlocks after you select
                one.
              </div>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <span className="block text-lg font-bold tracking-wider text-[#0668E1]">
              Recruiter schedule update
            </span>
            <h3 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
              Review what changed.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              The recruiter changed the schedule for this interview. The new time
              is now reflected in Organize.
            </p>

            <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-2.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold tracking-wider text-[#0668E1]">
                  Interview invitation · {current.company}
                </span>
                <span className="shrink-0 text-sm font-semibold text-[#525252]">
                  {responseFor(current)}
                </span>
              </div>
              <div className="text-base font-extrabold leading-snug text-[#1B1C17]">
                {current.role}
              </div>
              <div className="flex flex-wrap gap-3 text-sm font-medium text-[#525252]">
                <span>
                  Previous ·{" "}
                  <b>{formatInviteDate(current.offsetDays, current.time)}</b>
                </span>
                <span>
                  Updated ·{" "}
                  <b className="text-[#0668E1]">
                    {formatInviteDate(current.offsetDays, current.updatedTime)}
                  </b>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setInvites((prev) =>
                  prev.map((x) =>
                    x.id === current.id ? { ...x, updateReviewed: true } : x
                  )
                )
              }
              className={`card-hover-shadow h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-lg font-bold leading-none shadow-none! transition-colors hover:shadow-none! ${current.updateReviewed
                ? "border-[#19734A] bg-[#19734A] text-white"
                : "border-[#0668E1] bg-[#0668E1] text-white hover:bg-[#0558BF]"
                }`}
            >
              {current.updateReviewed ? "Reviewed" : "Review schedule change"}
            </button>

            <div
              role="status"
              className={`rounded-sm border px-3 py-2 text-lg font-semibold ${current.updateReviewed
                ? "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
                : "border-[#F59E0B]/40 bg-[#E17F06]/10 text-[#895400]"
                }`}
            >
              {current.updateReviewed
                ? "You reviewed the updated interview time. No live schedule was changed."
                : "The updated time is saved to this invitation in the preview."}
            </div>

            <button
              type="button"
              onClick={() => goTo(0)}
              className="card-hover-shadow h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 text-lg font-bold leading-none text-[#0668E1] shadow-none! transition-colors hover:border-[#0668E1] hover:bg-[#EEF6FF] hover:shadow-none!"
            >
              Return to upcoming interviews
            </button>
          </>
        )}
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative preview · Actions here do not change a live interview.
      </div>
    </aside>
  );
}
