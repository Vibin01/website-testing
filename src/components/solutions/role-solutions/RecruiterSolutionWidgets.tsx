"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";

const PREVIEW_FRAME_CLS =
  "relative overflow-hidden rounded-lg border border-[#B2D0F6] bg-white";
const PREVIEW_HEAD_CLS =
  "relative flex flex-wrap items-center justify-between gap-2 border-b border-[#DEEDFF] bg-[#F2F8FF] px-5 pt-4 pb-3 text-[#1B1C17] ";

const REASONS = [
  "Notice Period",
  "Job Stability",
  "Salary Expectations",
  "Leadership Skills",
  "Interview Responses",
  "Problem-Solving Skills",
  "Professionalism",
  "Cultural Fit",
  "Presentation Skills",
  "Technical Skills",
];

/* ============================================================================
   1. RECRUITER EVALUATOR WIDGET
   ============================================================================ */
export function RecruiterEvaluatorWidget() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState([true, true, true, false]);
  const [outcome, setOutcome] = useState<
    "Shortlist" | "On Hold" | "Reject" | "Offer"
  >("Shortlist");
  const [reason, setReason] = useState("Interview Responses");
  const [copied, setCopied] = useState<"idle" | "copied" | "fallback">("idle");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const complete = submitted.filter(Boolean).length;
  const pending = submitted.length - complete;
  const total = submitted.length;
  const pct = Math.round((complete / total) * 100);
  const needsReason = outcome === "On Hold" || outcome === "Reject";

  const stepTabs = ["Collect", "Track", "Decide", "Communicate"];
  const stepKickers = [
    "COLLECT PANEL FEEDBACK",
    "TRACK EVALUATION PROGRESS",
    "RECORD THE OUTCOME",
    "PREVIEW CANDIDATE COMMUNICATION",
  ];

  const outcomeLabel =
    outcome === "Shortlist"
      ? "Shortlisted"
      : outcome === "Reject"
        ? "Rejected"
        : outcome === "Offer"
          ? "Offer"
          : "On Hold";

  const toneCls =
    outcome === "Shortlist" || outcome === "Offer"
      ? "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
      : outcome === "Reject"
        ? "border-[#A83D35]/30 bg-[#FFF0EE] text-[#A83D35]"
        : "border-[#F59E0B]/40 bg-[#FFF4DF] text-[#895400]";

  const baseMessages: Record<typeof outcome, string> = {
    Shortlist:
      "Hello Candidate,\n\nThank you for meeting with us. We are pleased to invite you to the next stage for Role.\n\nWe will share the next steps shortly.\n\nRegards,\nRecruitment Team",
    "On Hold":
      "Hello Candidate,\n\nThank you for meeting with us about Role. Your application is currently on hold while we complete our review.\n\nWe will share an update as soon as we can.\n\nRegards,\nRecruitment Team",
    Reject:
      "Hello Candidate,\n\nThank you for taking the time to interview for Role. After reviewing the interview feedback, we will not be progressing your application further.\n\nWe appreciate your interest and wish you well.\n\nRegards,\nRecruitment Team",
    Offer:
      "Hello Candidate,\n\nWe are pleased to share that we would like to move forward with an offer for Role. We will contact you with the details and next steps.\n\nRegards,\nRecruitment Team",
  };

  const reasonLine = needsReason ? `\n\nContext: ${reason}.` : "";
  const messageText = baseMessages[outcome].replace(
    /\n\nRegards,/,
    `${reasonLine}\n\nRegards,`
  );

  const handleTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % stepTabs.length;
    else if (e.key === "ArrowLeft")
      n = (i + stepTabs.length - 1) % stepTabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = stepTabs.length - 1;
    else return;
    e.preventDefault();
    setStep(n);
    setCopied("idle");
    tabRefs.current[n]?.focus();
  };

  const copyPreview = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied("copied");
    } catch {
      setCopied("fallback");
    }
  };

  return (
    <aside
      aria-label="Interactive Easy Evaluator feedback preview"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h6 font-extrabold">
          From panel input to candidate update
        </b>
        <span className="rounded-sm border border-[#B2D0F6] bg-white px-2.5 py-0.5 text-lg font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      {/* Step Tabs */}
      <div
        role="tablist"
        aria-label="Feedback workflow steps"
        className="grid grid-cols-4 gap-1.5 border-b border-[#DEEDFF] bg-white px-2.5 py-2"
      >
        {stepTabs.map((label, i) => {
          const isSel = step === i;
          return (
            <button
              key={label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSel}
              tabIndex={isSel ? 0 : -1}
              onClick={() => {
                setStep(i);
                setCopied("idle");
              }}
              onKeyDown={(e) => handleTabKey(e, i)}
              className={`flex cursor-pointer flex-col items-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] px-1.5 py-2 text-center transition-colors sm:flex-row sm:justify-center sm:gap-1.5 ${isSel
                ? "bg-[#0668E1] text-white"
                : "text-[#525252] hover:bg-white hover:text-[#0668E1]"
                }`}
            >
              <span className="text-lg font-extrabold opacity-85">
                0{i + 1}
              </span>
              <span className="text-lg font-bold sm:text-lg">{label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="p-[clamp(16px,calc(24/1920*100vw),24px)]"
      >
        <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
          {stepKickers[step]}
        </span>

        <div className="mt-3 grid">
          {/* Steps 0–2 share the panel counter bar above */}
          <div
            aria-hidden={step >= 3}
            className={`col-start-1 row-start-1 ${step < 3 ? "" : "pointer-events-none invisible select-none"
              }`}
          >
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5 text-center">
                <b className="exo-2 block text-h5 font-extrabold text-[#0668E1]">
                  {complete}
                </b>
                <span className="text-lg font-medium text-[#525252]">
                  Completed
                </span>
              </div>
              <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5 text-center">
                <b className="exo-2 block text-h5 font-extrabold text-[#1B1C17]">
                  {pending}
                </b>
                <span className="text-lg font-medium text-[#525252]">
                  Pending
                </span>
              </div>
              <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5 text-center">
                <b className="exo-2 block text-h5 font-extrabold text-[#1B1C17]">
                  {total}
                </b>
                <span className="text-lg font-medium text-[#525252]">
                  Panel inputs
                </span>
              </div>
            </div>

            <div className="mt-3 grid">
              <div
                aria-hidden={step !== 0}
                className={`col-start-1 row-start-1 space-y-3 ${step === 0 ? "" : "pointer-events-none invisible select-none"
                  }`}
              >
                <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                  Bring panel feedback together.
                </h3>
                <p className="text-lg font-medium text-[#525252]">
                  Select a panel slot to toggle its illustrative evaluation status.
                </p>

                <div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#EEF6FF]">
                    <div
                      className="h-full rounded-full bg-[#0668E1] transition-all duration-200"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-lg font-semibold text-[#525252]">
                    <span>{pct}% submitted</span>
                    <span>{pending} waiting</span>
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Panel evaluation completion"
                  className="grid grid-cols-2 gap-2"
                >
                  {submitted.map((yes, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={yes}
                      onClick={() =>
                        setSubmitted((prev) =>
                          prev.map((v, idx) => (idx === i ? !v : v))
                        )
                      }
                      className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 py-2 text-left text-lg font-bold transition-colors ${yes
                        ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                        : "border-[#DEEDFF] bg-white text-[#525252]"
                        }`}
                    >
                      Panel 0{i + 1} · {yes ? "Submitted" : "Pending"}
                    </button>
                  ))}
                </div>

                <div
                  role="status"
                  className={`rounded-sm border px-3 py-2 text-lg font-semibold ${pending
                    ? "border-[#F59E0B]/40 bg-[#FFF4DF] text-[#895400]"
                    : "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
                    }`}
                >
                  {pending
                    ? `${pending} panel ${pending === 1 ? "input is" : "inputs are"} still pending. Review the feedback that has arrived and follow up where needed.`
                    : "All illustrative panel inputs are in. Feedback is ready for review."}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-4 py-2.5 text-lg font-bold text-white hover:bg-[#0668E1]"
                >
                  <span>Check evaluation progress</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div
                aria-hidden={step !== 1}
                className={`col-start-1 row-start-1 space-y-3 ${step === 1 ? "" : "pointer-events-none invisible select-none"
                  }`}
              >
                <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                  Make pending feedback visible.
                </h3>
                <p className="text-lg font-medium text-[#525252]">
                  See which evaluations are complete and where the recruiter may
                  need to follow up.
                </p>

                <div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#EEF6FF]">
                    <div
                      className="h-full rounded-full bg-[#0668E1] transition-all duration-200"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-lg font-semibold text-[#525252]">
                    <span>Evaluation progress</span>
                    <span>
                      {complete} of {total} complete
                    </span>
                  </div>
                </div>

                <div
                  className={`rounded-sm border px-3 py-2.5 text-lg font-semibold ${pending
                    ? "border-[#F59E0B]/40 bg-[#FFF4DF] text-[#895400]"
                    : "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
                    }`}
                >
                  <strong>
                    {pending ? `${pending} pending` : "All feedback received"}
                  </strong>{" "}
                  ·{" "}
                  {pending
                    ? "Identify missing inputs and focus follow-up before the outcome stalls."
                    : "The panel feedback is ready to support a decision."}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 py-2 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
                  >
                    <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                    <span>Review panel inputs</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-3 py-2 text-lg font-bold text-white hover:bg-[#0668E1]"
                  >
                    <span>Review outcome options</span>
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                className={`rounded-sm border px-3 py-2.5 text-lg font-semibold ${pending
                  ? "border-[#F59E0B]/40 bg-[#FFF4DF] text-[#895400]"
                  : "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
                  }`}
              >
                <strong>
                  {pending ? `${pending} pending` : "All feedback received"}
                </strong>{" "}
                ·{" "}
                {pending
                  ? "Identify missing inputs and focus follow-up before the outcome stalls."
                  : "The panel feedback is ready to support a decision."}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 py-2 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
                >
                  <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                  <span>Review panel inputs</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-3 py-2 text-lg font-bold text-white hover:bg-[#0668E1]"
                >
                  <span>Review outcome options</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              aria-hidden={step !== 2}
              className={`col-start-1 row-start-1 space-y-3 ${step === 2 ? "" : "pointer-events-none invisible select-none"
                }`}
            >
              <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
                Move the interview toward an outcome.
              </h3>
              <p className="text-lg font-medium text-[#525252]">
                Review the feedback summary, then record the recruiter’s decision.
                The preview does not infer an outcome from feedback.
              </p>

              <div>
                <span
                  id="outcomeLabel"
                  className="block text-lg font-bold uppercase tracking-wider text-[#525252]"
                >
                  Select an outcome
                </span>
                <div
                  role="group"
                  aria-labelledby="outcomeLabel"
                  className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {(["Shortlist", "On Hold", "Reject", "Offer"] as const).map(
                    (o) => (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={outcome === o}
                        onClick={() => setOutcome(o)}
                        className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2 py-2 text-lg font-bold ${outcome === o
                          ? "border-[#0668E1] bg-[#0668E1] text-white"
                          : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#B2D0F6]"
                          }`}
                      >
                        {o}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid">
                <div
                  aria-hidden={!needsReason}
                  className={`col-start-1 row-start-1 ${needsReason
                    ? ""
                    : "pointer-events-none invisible select-none"
                    }`}
                >
                  <label
                    htmlFor="reasonSelect"
                    className="block text-lg font-bold uppercase tracking-wider text-[#525252]"
                  >
                    {outcome === "On Hold"
                      ? "Follow-up context"
                      : "Relevant feedback area or reason"}
                  </label>
                  <select
                    id="reasonSelect"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#B2D0F6] bg-[#F2F8FF] px-3 py-2 text-lg font-bold text-[#1B1C17] outline-none focus:border-[#0668E1]"
                  >
                    {REASONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div
                  aria-hidden={needsReason}
                  className={`col-start-1 row-start-1 flex items-center rounded-sm border border-dashed border-[#DEEDFF] bg-[#F8FBFF] px-3 text-lg font-medium text-[#727272] ${!needsReason
                    ? ""
                    : "pointer-events-none invisible select-none"
                    }`}
                >
                  No additional reason required for {outcomeLabel}.
                </div>
              </div>

              <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-3 text-lg font-medium text-[#303030]">
                <strong className="block font-bold text-[#1B1C17]">
                  Decision readiness
                </strong>
                {pending
                  ? `${pending} panel inputs remain pending. Review the available feedback before confirming the outcome.`
                  : "All illustrative panel inputs are complete. Review the feedback before confirming the outcome."}
              </div>

              <div
                role="status"
                className={`rounded-sm border px-3 py-2 text-lg font-semibold ${toneCls}`}
              >
                Selected outcome: <strong>{outcomeLabel}</strong>
                {needsReason ? ` · ${reason}` : ""}
              </div>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-4 py-2.5 text-lg font-bold text-white hover:bg-[#0668E1]"
              >
                <span>Preview candidate communication</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          aria-hidden={step !== 3}
          className={`col-start-1 row-start-1 space-y-3 ${step === 3 ? "" : "pointer-events-none invisible select-none"
            }`}
        >
          <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
            Communicate the outcome clearly.
          </h3>
          <p className="text-lg font-medium text-[#525252]">
            Preview the built-in message with its outcome and selected context
            before sending.
          </p>

          <div className={`rounded-sm border px-3 py-2 text-lg font-bold ${toneCls}`}>
            <strong>{outcomeLabel}</strong>
            {needsReason ? ` · ${reason}` : ""}
          </div>

          <div className="rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-[#DEEDFF] pb-2">
              <b className="text-lg font-extrabold text-[#1B1C17]">
                {outcomeLabel} · message preview
              </b>
              <span className="rounded-sm bg-[#EEF6FF] px-2 py-0.5 text-lg font-bold text-[#0668E1]">
                Connect EC template
              </span>
            </div>
            <div className="mt-2.5 grid">
              {(["Shortlist", "On Hold", "Reject", "Offer"] as const).map(
                (o) => {
                  const ghostReason =
                    o === "On Hold" || o === "Reject"
                      ? `\n\nContext: ${reason}.`
                      : "";
                  const ghostText = baseMessages[o].replace(
                    /\n\nRegards,/,
                    `${ghostReason}\n\nRegards,`
                  );
                  return (
                    <pre
                      key={o}
                      aria-hidden="true"
                      className="pointer-events-none invisible col-start-1 row-start-1 select-none whitespace-pre-wrap font-[family-name:var(--font-ibm)] text-lg font-medium leading-relaxed"
                    >
                      {ghostText}
                    </pre>
                  );
                }
              )}
              <pre className="col-start-1 row-start-1 whitespace-pre-wrap font-[family-name:var(--font-ibm)] text-lg font-medium leading-relaxed text-[#303030]">
                {messageText}
              </pre>
            </div>
            <button
              type="button"
              onClick={copyPreview}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 py-1.5 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
            >
              {copied === "copied" ? (
                <>
                  <Check className="size-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : copied === "fallback" ? (
                <span>Select and copy the preview</span>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  <span>Copy sample text</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5 text-lg font-medium text-[#525252]">
            This illustrative template uses the selected outcome and context.
            Review and personalize it before communicating with a candidate.
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 py-2 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
          >
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            <span>Adjust outcome</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div aria-hidden="true" className="h-1 bg-[#EEF6FF]">
        <div
          className="h-full bg-[#0668E1] transition-all duration-200"
          style={{ width: `${(step + 1) * 25}%` }}
        />
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative preview · No candidate data or messages are sent.
      </div>
    </aside >
  );
}

/* ============================================================================
   2. RECRUITER FACILITATOR WIDGET
   ============================================================================ */
export function RecruiterFacilitatorWidget() {
  const [activeState, setActiveState] = useState<
    "accepted" | "pending" | "noresponse"
  >("accepted");
  const [activeVault, setActiveVault] = useState<"doc" | "pix" | "vid">("doc");
  const [selected, setSelected] = useState(false);
  const [joinMeta, setJoinMeta] = useState<{
    dateLabel: string;
    d: number;
    h: number;
    m: number;
  }>({ dateLabel: "Upcoming", d: 4, h: 0, m: 0 });

  useEffect(() => {
    const joinDate = new Date();
    joinDate.setDate(joinDate.getDate() + 4);
    joinDate.setHours(10, 0, 0, 0);
    const dateLabel = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(joinDate);

    const updateTimer = () => {
      const ms = Math.max(0, joinDate.getTime() - Date.now());
      setJoinMeta({
        dateLabel,
        d: Math.floor(ms / 86400000),
        h: Math.floor((ms % 86400000) / 3600000),
        m: Math.floor((ms % 3600000) / 60000),
      });
    };
    updateTimer();
    const id = window.setInterval(updateTimer, 60000);
    return () => window.clearInterval(id);
  }, []);

  const states = {
    accepted: {
      label: "Accepted",
      note: "Accepted offer · Keep the joining transition active with relevant follow-up.",
    },
    pending: {
      label: "Yet to accept",
      note: "Response pending · Keep the offer status visible and use recruiter follow-up as needed.",
    },
    noresponse: {
      label: "No response",
      note: "No response · Review the candidate record and decide whether follow-up is needed.",
    },
  };

  const vaults = {
    doc: ["Joining information", "Welcome and Joining Guide.pdf"],
    pix: ["Workplace content", "Meet the Team.jpg"],
    vid: ["Welcome video", "Welcome to Our Team.mp4"],
  };

  const st = states[activeState];
  const vaultItem = vaults[activeVault];

  return (
    <aside
      aria-label="Interactive Easy Facilitator post-offer preview"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h6 font-extrabold">
          Offer-to-joining follow-through
        </b>
        <span className="rounded-sm border border-[#B2D0F6] bg-white px-2.5 py-0.5 text-lg font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      <div className="space-y-4 p-[clamp(16px,calc(24/1920*100vw),24px)]">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-3">
          <div>
            <small className="block text-lg font-medium text-[#727272]">
              Candidate · Sample record
            </small>
            <strong className="text-lg font-extrabold text-[#1B1C17]">
              Aarav Mehta · Product Analyst
            </strong>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-lg font-bold ${activeState === "accepted"
              ? "bg-[#E8F7EF] text-[#19734A]"
              : "bg-[#FFF4DF] text-[#895400]"
              }`}
          >
            {st.label}
          </span>
        </div>

        <div
          role="group"
          aria-label="Candidate offer response"
          className="grid grid-cols-3 gap-1.5 rounded-sm border border-[#DEEDFF] bg-[#F9F9F9] p-1"
        >
          {(["accepted", "pending", "noresponse"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={activeState === k}
              onClick={() => setActiveState(k)}
              className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] py-1.5 text-lg font-bold transition-colors ${activeState === k
                ? "bg-[#0668E1] text-white"
                : "text-[#525252] hover:text-[#0668E1]"
                }`}
            >
              {states[k].label}
            </button>
          ))}
        </div>

        <div className="rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-3.5">
          <div className="text-lg font-bold text-[#0668E1]">
            Joining date · {joinMeta.dateLabel} at 10:00 AM
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              [String(joinMeta.d).padStart(2, "0"), "Days"],
              [String(joinMeta.h).padStart(2, "0"), "Hours"],
              [String(joinMeta.m).padStart(2, "0"), "Mins"],
            ].map(([val, lbl]) => (
              <div
                key={lbl}
                className="rounded-sm border border-[#DEEDFF] bg-white py-2 text-center"
              >
                <b className="exo-2 block text-h5 font-extrabold text-[#1B1C17]">
                  {val}
                </b>
                <span className="text-lg font-semibold text-[#525252]">
                  {lbl}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2.5 text-lg font-medium text-[#303030]">
            {st.note}
          </div>
        </div>

        <div>
          <p className="text-lg font-bold uppercase tracking-wider text-[#0668E1]">
            Choose approved welcome content
          </p>
          <div
            role="group"
            aria-label="Choose content from a vault"
            className="mt-1.5 grid grid-cols-3 gap-1.5"
          >
            {(["doc", "pix", "vid"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={activeVault === v}
                onClick={() => {
                  setActiveVault(v);
                  setSelected(false);
                }}
                className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border py-1.5 text-lg font-bold ${activeVault === v
                  ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                  : "border-[#DEEDFF] bg-white text-[#525252]"
                  }`}
              >
                {v.toUpperCase()} Vault
              </button>
            ))}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-3 rounded-sm border border-[#DEEDFF] bg-white p-3">
            <div className="min-w-0">
              <small className="block text-lg font-bold text-[#0668E1]">
                {vaultItem[0]}
              </small>
              <strong className="block truncate text-lg font-extrabold text-[#1B1C17]">
                {vaultItem[1]}
              </strong>
            </div>
            <button
              type="button"
              onClick={() => setSelected((s) => !s)}
              className={`shrink-0 cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] px-3 py-1.5 text-lg font-bold ${selected
                ? "bg-[#19734A] text-white"
                : "bg-[#0668E1] text-white hover:bg-[#0668E1]"
                }`}
            >
              {selected ? "Selected" : "Select"}
            </button>
          </div>

          <div
            aria-live="polite"
            className="mt-2 rounded-sm bg-[#F8FBFF] px-3 py-2 text-lg font-medium text-[#525252]"
          >
            {selected
              ? "Marked for recruiter follow-up in this preview. No message was sent."
              : "Illustrative resource · Select to mark for follow-up."}
          </div>
        </div>
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative preview · No candidate data or messages are sent.
      </div>
    </aside>
  );
}

/* ============================================================================
   3. RECRUITER PREDICTOR WIDGET (+ Changes Document Item 3: Highlight "1 day")
   ============================================================================ */
const PREDICTOR_TIERS = [
  { name: "Tier 1 · Free", rate: 10 },
  { name: "Tier 2 · Diagnosis", rate: 20 },
  { name: "Tier 3 · Alignment", rate: 40 },
];

export function RecruiterPredictorWidget() {
  const [view, setView] = useState<"without" | "with">("without");
  const [tierIdx, setTierIdx] = useState(0);
  const [timer, setTimer] = useState(10);
  const [phase, setPhase] = useState<"waiting" | "not-present" | "no-show">(
    "waiting"
  );
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (view !== "without") return;
    setTimer(10);
    setPhase("waiting");
    let graceId: number | null = null;
    const tickId = window.setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          window.clearInterval(tickId);
          setPhase("not-present");
          graceId = window.setTimeout(() => setPhase("no-show"), 1800);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      window.clearInterval(tickId);
      if (graceId) window.clearTimeout(graceId);
    };
  }, [view, runKey]);

  const totalDays = 10;
  const activeTier = PREDICTOR_TIERS[tierIdx];
  const windowDays = (totalDays * activeTier.rate) / 100;
  const opensAt = totalDays - windowDays;
  const timeLabel = (v: number) => `${v} ${v === 1 ? "day" : "days"}`;
  const windowText =
    windowDays < 1
      ? `${Math.round(windowDays * 24)} hours`
      : timeLabel(windowDays);
  const opensText = timeLabel(opensAt);

  const withoutStatus =
    phase === "waiting"
      ? "Will the candidate attend?"
      : phase === "not-present"
        ? "Interview time reached · Candidate not present"
        : "Interview No-Show";

  const panelText =
    view === "with"
      ? "Can be informed ahead of time"
      : phase === "waiting"
        ? "Logged in · Ready"
        : phase === "not-present"
          ? "Interview time reached"
          : "Time lost";

  const recruiterText =
    view === "with"
      ? "Time to act before interview"
      : phase === "waiting"
        ? "Waiting for candidate"
        : phase === "not-present"
          ? "Candidate has not joined"
          : "Interview No-Show identified now";

  return (
    <aside
      aria-label="Interactive Easy Predictor participation preview"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h6 font-extrabold">
          Interview participation preview
        </b>
        <span className="rounded-sm border border-[#B2D0F6] bg-white px-2.5 py-0.5 text-lg font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      <div className="space-y-3.5 p-[clamp(16px,calc(24/1920*100vw),24px)]">
        <div>
          <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
            Interview status · Scheduled
          </span>
          <h3 className="exo-2 mt-0.5 text-h5 font-extrabold text-[#1B1C17]">
            The candidate intends to attend. Will they?
          </h3>
          <p className="mt-1 text-lg font-medium text-[#525252]">
            The interview status stays Scheduled. Predictor can surface a
            potential participation change while there’s still time to act.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Compare interview participation views"
          className="grid grid-cols-2 gap-1.5 rounded-sm border border-[#DEEDFF] bg-[#F9F9F9] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "without"}
            onClick={() => {
              setView("without");
              setRunKey((k) => k + 1);
            }}
            className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] py-1.5 text-lg font-bold transition-colors sm:text-lg ${view === "without"
              ? "bg-[#0668E1] text-white"
              : "text-[#525252] hover:text-[#0668E1]"
              }`}
          >
            Without Predictor
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "with"}
            onClick={() => setView("with")}
            className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] py-1.5 text-lg font-bold transition-colors sm:text-lg ${view === "with"
              ? "bg-[#0668E1] text-white"
              : "text-[#525252] hover:text-[#0668E1]"
              }`}
          >
            With Predictor
          </button>
        </div>

        <div className="flex items-center justify-between rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] px-3 py-2 text-lg">
          <span className="font-semibold text-[#525252]">Interview status</span>
          <strong className="font-extrabold text-[#1B1C17]">
            {view === "without" && phase === "no-show"
              ? "Interview No-Show"
              : "Scheduled"}
          </strong>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-lg">
          <div className="rounded-sm border border-[#DEEDFF] bg-white p-2.5">
            <b className="block text-lg font-bold uppercase tracking-wider text-[#0668E1]">
              INTERVIEW PANEL
            </b>
            <span className="mt-0.5 block font-semibold text-[#303030]">
              {panelText}
            </span>
          </div>
          <div className="rounded-sm border border-[#DEEDFF] bg-white p-2.5">
            <b className="block text-lg font-bold uppercase tracking-wider text-[#0668E1]">
              RECRUITER
            </b>
            <span className="mt-0.5 block font-semibold text-[#303030]">
              {recruiterText}
            </span>
          </div>
        </div>

        <div aria-live="polite" className="grid">
          <div
            aria-hidden={view !== "without"}
            className={`col-start-1 row-start-1 ${view === "without"
              ? ""
              : "pointer-events-none invisible select-none"
              }`}
          >
            {phase === "no-show" ? (
              <div className="rounded-md border border-[#A83D35]/30 bg-[#FFF0EE] p-4">
                <span className="block text-lg font-bold uppercase tracking-wider text-[#A83D35]">
                  WITHOUT PREDICTOR · KNOWN AT INTERVIEW TIME
                </span>
                <h4 className="exo-2 mt-1 text-h6 font-extrabold text-[#1B1C17]">
                  The candidate does not attend.
                </h4>
                <p className="mt-1 text-lg font-medium text-[#525252]">
                  The recruiter discovers the no-show when the panel is ready,
                  after the scheduled time arrives.
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 text-lg">
                  <div className="rounded-sm bg-white/80 p-2">
                    <b className="block text-[#A83D35]">INTERVIEW PANELS</b>
                    Time lost · Schedule disrupted
                  </div>
                  <div className="rounded-sm bg-white/80 p-2">
                    <b className="block text-[#A83D35]">RECRUITMENT TEAMS</b>
                    More follow-up · Possible repeat sourcing
                  </div>
                  <div className="rounded-sm bg-white/80 p-2">
                    <b className="block text-[#A83D35]">BUSINESS LEADERS</b>
                    Vacancy and delivery priorities delayed
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRunKey((k) => k + 1)}
                  className="mt-3 w-full cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#A83D35] bg-white px-3 py-2 text-lg font-bold text-[#A83D35] hover:bg-[#FFF8F7]"
                >
                  Replay 10-second preview
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div
                  className={`rounded-md border p-4 text-center ${phase === "not-present"
                    ? "border-[#F59E0B]/45 bg-[#FFF4DF] text-[#895400]"
                    : "border-[#DEEDFF] bg-[#F2F8FF] text-[#1B1C17]"
                    }`}
                >
                  <div className="exo-2 text-h3 font-extrabold">
                    {phase === "waiting"
                      ? `00:${String(timer).padStart(2, "0")}`
                      : "00:00"}
                  </div>
                  <div className="mt-0.5 text-lg font-bold uppercase tracking-wider opacity-75">
                    Accelerated preview · time until interview
                  </div>
                  <div className="mt-2 text-lg font-bold">{withoutStatus}</div>
                </div>
                <p className="text-lg font-medium text-[#727272]">
                  In this illustrative scenario, the candidate has not joined
                  when the scheduled interview time arrives.
                </p>
              </div>
            )}
          </div>

          <div
            aria-hidden={view !== "with"}
            className={`col-start-1 row-start-1 rounded-md border border-[#B2D0F6] bg-[#F2F8FF] p-4 space-y-3 ${view === "with"
              ? ""
              : "pointer-events-none invisible select-none"
              }`}
          >
            <span className="block text-lg font-bold uppercase tracking-wider text-[#0668E1]">
              WITH PREDICTOR · {activeTier.name.toUpperCase()} ·{" "}
              {activeTier.rate}%
            </span>
            <h4 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
              Potential attendance concern surfaces before interview time.
            </h4>

            {/* Highlighted Intervention Window Readout ("1 day" highlighted prominently per Changes document) */}
            <div className="rounded-md border-2 border-[#0668E1] bg-[linear-gradient(135deg,#FFFFFF_0%,#E6F1FF_100%)] p-3.5 shadow-web-mini">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0668E1] px-3.5 py-1 text-h5 font-extrabold text-white shadow-xs">
                  {windowText}
                </span>
                <span className="text-lg font-bold uppercase tracking-wider text-[#0668E1]">
                  Intervention Window ({activeTier.rate}%)
                </span>
              </div>

              {/* Visual right-aligned intervention window track */}
              <div
                aria-hidden="true"
                className="relative mt-2.5 h-2.5 overflow-hidden rounded-full bg-[#DEEDFF]"
              >
                <span
                  className="absolute inset-y-0 right-0 rounded-full bg-[#0668E1] transition-all duration-200"
                  style={{ width: `${activeTier.rate}%` }}
                />
              </div>

              <p className="mt-2.5 text-lg font-medium leading-relaxed text-[#303030]">
                <strong className="font-bold text-[#1B1C17]">
                  Potential intervention time
                </strong>{" "}
                on this illustrative {totalDays}-day interview timeline.
                <br />
                Window opens {opensText} after the schedule is accepted,
                leaving{" "}
                <span className="inline-block rounded-sm bg-[#0668E1]/15 px-1.5 py-0.5 font-extrabold text-[#0668E1] ring-1 ring-[#0668E1]/35">
                  {windowText}
                </span>{" "}
                before interview time.
              </p>
            </div>

            <div
              role="group"
              aria-label="Select illustrative Predictor tier"
              className="grid grid-cols-3 gap-1.5"
            >
              {PREDICTOR_TIERS.map((tier, index) => (
                <button
                  key={tier.name}
                  type="button"
                  aria-pressed={tierIdx === index}
                  onClick={() => setTierIdx(index)}
                  className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2 py-2 text-center text-lg font-bold transition-colors ${tierIdx === index
                    ? "border-[#0668E1] bg-[#0668E1] text-white"
                    : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#B2D0F6]"
                    }`}
                >
                  <span className="block">{tier.name}</span>
                  <span className="block text-lg opacity-85">
                    {tier.rate}% window
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-2 text-lg">
              {[
                [
                  "1",
                  "Contact the candidate",
                  "to clarify whether their situation has changed and confirm attendance.",
                ],
                [
                  "2",
                  "If participation remains unclear,",
                  "coordinate the candidate’s one-time reschedule or review an alternative.",
                ],
                [
                  "3",
                  "Keep the panel informed",
                  "early enough to use the time well.",
                ],
              ].map(([num, bold, rest]) => (
                <div
                  key={num}
                  className="flex items-start gap-2.5 rounded-sm border border-[#DEEDFF] bg-white p-2.5"
                >
                  <b className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] text-lg font-extrabold text-[#0668E1]">
                    {num}
                  </b>
                  <span className="text-[#303030]">
                    <strong className="text-[#1B1C17]">{bold}</strong> {rest}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-lg font-medium text-[#727272]">
              A potential participation signal prompts timely follow-up; it
              does not guarantee a no-show. No model criteria are shown.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative scenario · The 10-second countdown is accelerated · No
        messages sent.
      </div>
    </aside>
  );
}

/* ============================================================================
   4. RECRUITER SCHEDULER WIDGET
   ============================================================================ */
export function RecruiterSchedulerWidget() {
  const [step, setStep] = useState(0);
  const [level, setLevel] = useState(1);
  const [date, setDate] = useState("");
  const [todayMin, setTodayMin] = useState("");
  const [time, setTime] = useState("10:00");
  const [dateWarning, setDateWarning] = useState("");
  const [response, setResponse] = useState<"Accepted" | "Pending" | "No Action">(
    "Pending"
  );
  const [decision, setDecision] = useState<
    "" | "Accept" | "Reschedule" | "Decline"
  >("");
  const [action, setAction] = useState<
    "" | "Update interview" | "Notify stakeholders"
  >("");
  const [countdown, setCountdown] = useState<{
    valid: boolean;
    parts: [number, number, number, number];
  }>({ valid: true, parts: [1, 0, 0, 0] });

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stepTabs = ["Organize", "Track", "Capture", "Synchronize"];
  const stepKickers = [
    "ORGANIZE THE INTERVIEW",
    "TRACK THE RESPONSE",
    "CAPTURE THE DECISION",
    "SYNCHRONIZE THE CHANGE",
  ];

  useEffect(() => {
    const key = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    setTodayMin(key(today));
    setDate((prev) => prev || key(tomorrow));
  }, []);

  useEffect(() => {
    const updateTick = () => {
      if (!date || !time) {
        setCountdown({ valid: false, parts: [0, 0, 0, 0] });
        return;
      }
      const target = new Date(`${date}T${time}`).getTime();
      const rem = target - Date.now();
      if (!Number.isFinite(target) || rem <= 0) {
        setCountdown({ valid: false, parts: [0, 0, 0, 0] });
        return;
      }
      setCountdown({
        valid: true,
        parts: [
          Math.floor(rem / 86400000),
          Math.floor((rem % 86400000) / 3600000),
          Math.floor((rem % 3600000) / 60000),
          Math.floor((rem % 60000) / 1000),
        ],
      });
    };
    updateTick();
    const id = window.setInterval(updateTick, 1000);
    return () => window.clearInterval(id);
  }, [date, time]);

  const formatTime12 = (hhmm: string) => {
    const [hStr, mStr] = hhmm.split(":");
    const hNum = Number(hStr);
    if (!Number.isFinite(hNum) || !mStr) return "Time not set";
    const suffix = hNum >= 12 ? "PM" : "AM";
    const h12 = hNum % 12 === 0 ? 12 : hNum % 12;
    return `${h12}:${mStr} ${suffix}`;
  };

  const dateText = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
    : "Date pending";
  const timeText = time ? formatTime12(time) : "Time not set";
  const planSummary = `Level ${level} · ${dateText} · ${timeText}`;

  const handleTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % stepTabs.length;
    else if (e.key === "ArrowLeft")
      next = (i + stepTabs.length - 1) % stepTabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = stepTabs.length - 1;
    else return;
    e.preventDefault();
    setStep(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <aside
      aria-label="Interactive Easy Scheduler workflow preview"
      className={PREVIEW_FRAME_CLS}
    >
      <div className={PREVIEW_HEAD_CLS}>
        <b className="exo-2 text-h6 font-extrabold">Schedule an interview</b>
        <span className="rounded-sm border border-[#B2D0F6] bg-white px-2.5 py-0.5 text-lg font-bold uppercase tracking-wider text-[#0668E1]">
          Interactive preview
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Scheduler workflow steps"
        className="grid grid-cols-4 gap-1.5 border-b border-[#DEEDFF] bg-white px-2.5 py-2"
      >
        {stepTabs.map((label, i) => {
          const isSel = step === i;
          return (
            <button
              key={label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSel}
              tabIndex={isSel ? 0 : -1}
              onClick={() => setStep(i)}
              onKeyDown={(e) => handleTabKey(e, i)}
              className={`flex cursor-pointer flex-col items-center rounded-[clamp(6px,calc(8/1920*100vw),8px)] px-1.5 py-2 text-center transition-colors sm:flex-row sm:justify-center sm:gap-1.5 ${isSel
                ? "bg-[#0668E1] text-white"
                : "text-[#525252] hover:bg-white hover:text-[#0668E1]"
                }`}
            >
              <span className="text-lg font-extrabold opacity-85">
                0{i + 1}
              </span>
              <span className="text-lg font-bold sm:text-lg">{label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="p-[clamp(16px,calc(24/1920*100vw),24px)]"
      >
        <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
          {stepKickers[step]}
        </span>

        <div className="mt-2 grid">
          <div
            aria-hidden={step !== 0}
            className={`col-start-1 row-start-1 space-y-3 ${step === 0 ? "" : "pointer-events-none invisible select-none"
              }`}
          >
            <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
              Start with the interview schedule.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              Set the level, date and time. Keep panel and meeting details with
              the interview.
            </p>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-lg">
              <div>
                <label
                  htmlFor="demoLevel"
                  className="block font-bold text-[#1B1C17]"
                >
                  Interview level
                </label>
                <input
                  id="demoLevel"
                  type="number"
                  min={1}
                  value={level}
                  onChange={(e) =>
                    setLevel(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="mt-1 w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-2.5 py-2 font-bold text-[#1B1C17]"
                />
              </div>
              <div>
                <label
                  htmlFor="demoDate"
                  className="block font-bold text-[#1B1C17]"
                >
                  Date · today or later
                </label>
                <input
                  id="demoDate"
                  type="date"
                  min={todayMin}
                  value={date}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && todayMin && val < todayMin) {
                      setDate("");
                      setDateWarning("Choose today or a future date.");
                    } else {
                      setDate(val);
                      setDateWarning("");
                    }
                  }}
                  className="mt-1 w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-2.5 py-2 font-bold text-[#1B1C17]"
                />
              </div>
              <div>
                <label
                  htmlFor="demoTime"
                  className="block font-bold text-[#1B1C17]"
                >
                  Time
                </label>
                <input
                  id="demoTime"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1 w-full rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-2.5 py-2 font-bold text-[#1B1C17]"
                />
              </div>
            </div>

            <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] px-3 py-2 text-lg font-semibold text-[#303030]">
              {planSummary} · Panel &amp; meeting link stay attached in Scheduler.
            </div>

            {dateWarning && (
              <div className="rounded-sm border border-[#A83D35]/40 bg-[#FFF0EE] px-3 py-2 text-lg font-bold text-[#A83D35]">
                {dateWarning}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                if (!date || (todayMin && date < todayMin)) {
                  setDateWarning(
                    "Choose today or a future date before continuing."
                  );
                  return;
                }
                setStep(1);
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-4 py-2.5 text-lg font-bold text-white hover:bg-[#0668E1]"
            >
              <span>Review candidate responses</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div
            aria-hidden={step !== 1}
            className={`col-start-1 row-start-1 space-y-3 ${step === 1 ? "" : "pointer-events-none invisible select-none"
              }`}
          >
            <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
              Know who has responded.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              See candidate responses and pending confirmations across upcoming
              interviews.
            </p>

            <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-3 text-lg">
              <strong className="text-[#1B1C17]">{planSummary}</strong>
              <span className="block text-[#525252]">
                Interview invitation and candidate details stay together.
              </span>
            </div>

            <div
              role="group"
              aria-label="Select response status"
              className="grid grid-cols-3 gap-2"
            >
              {(["Accepted", "Pending", "No Action"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={response === r}
                  onClick={() => setResponse(r)}
                  className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border py-2 text-lg font-bold ${response === r
                    ? "border-[#0668E1] bg-[#0668E1] text-white"
                    : "border-[#DEEDFF] bg-white text-[#1B1C17]"
                    }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div
              role="status"
              className={`rounded-sm border px-3 py-2 text-lg font-semibold ${response === "Accepted"
                ? "border-[#19734A]/30 bg-[#E8F7EF] text-[#19734A]"
                : response === "Pending"
                  ? "border-[#F59E0B]/40 bg-[#FFF4DF] text-[#895400]"
                  : "border-[#DEEDFF] bg-[#F2F8FF] text-[#303030]"
                }`}
            >
              <strong>{response}</strong> ·{" "}
              {response === "Accepted"
                ? "Keep the interview time, panel and coordinates together for the next step."
                : response === "Pending"
                  ? "Follow up on the response while the scheduled time is still ahead."
                  : "Review the invitation and decide whether a follow-up is needed."}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-4 py-2.5 text-lg font-bold text-white hover:bg-[#0668E1]"
            >
              <span>Review candidate decision</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div
            aria-hidden={step !== 2}
            className={`col-start-1 row-start-1 space-y-3 ${step === 2 ? "" : "pointer-events-none invisible select-none"
              }`}
          >
            <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
              Make every candidate decision visible.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              Connect Accept, Reschedule or Decline to the relevant interview.
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-left">
              {(
                [
                  ["Accept", "Confirm participation."],
                  ["Reschedule", "Request a new interview time."],
                  ["Decline", "Decline this interview invitation."],
                ] as const
              ).map(([dKey, sub]) => (
                <button
                  key={dKey}
                  type="button"
                  aria-pressed={decision === dKey}
                  onClick={() => setDecision(dKey)}
                  className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border p-2.5 text-lg ${decision === dKey
                    ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                    : "border-[#DEEDFF] bg-white text-[#1B1C17]"
                    }`}
                >
                  <strong className="block font-extrabold">{dKey}</strong>
                  <small className="text-lg font-medium opacity-80">
                    {sub}
                  </small>
                </button>
              ))}
            </div>

            {decision && (
              <div
                role="status"
                className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3 py-2 text-lg font-semibold text-[#303030]"
              >
                <strong>
                  {decision === "Reschedule"
                    ? "Reschedule requested"
                    : decision === "Accept"
                      ? "Accepted"
                      : "Declined"}
                </strong>{" "}
                ·{" "}
                {decision === "Accept"
                  ? "Record the candidate’s acceptance against this interview invitation."
                  : decision === "Reschedule"
                    ? "Record the request, then coordinate a new interview time with the panel."
                    : "Record the candidate’s decline against this interview invitation."}
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-4 py-2.5 text-lg font-bold text-white hover:bg-[#0668E1]"
            >
              <span>Carry decision into schedule coordination</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div
            aria-hidden={step !== 3}
            className={`col-start-1 row-start-1 space-y-3 ${step === 3 ? "" : "pointer-events-none invisible select-none"
              }`}
          >
            <h3 className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
              Move everyone with the change.
            </h3>
            <p className="text-lg font-medium text-[#525252]">
              Use the captured response to coordinate the next schedule step with
              candidates and panels.
            </p>

            <div className="rounded-sm border border-[#DEEDFF] bg-[#F8FBFF] p-3 text-lg">
              <strong className="text-[#1B1C17]">{planSummary}</strong>
              <span className="block text-[#0668E1]">
                Candidate response:{" "}
                {decision === "Reschedule"
                  ? "Reschedule requested"
                  : decision === "Accept"
                    ? "Accepted"
                    : decision === "Decline"
                      ? "Declined"
                      : response}
              </span>
            </div>

            <div className="rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-3 text-center">
              <small className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                TIME UNTIL INTERVIEW
              </small>
              {countdown.valid ? (
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {(["Days", "Hours", "Mins", "Secs"] as const).map((lbl, idx) => (
                    <div
                      key={lbl}
                      className="rounded-sm border border-[#DEEDFF] bg-white py-1.5"
                    >
                      <b className="exo-2 block text-base font-extrabold text-[#1B1C17]">
                        {String(countdown.parts[idx]).padStart(idx ? 2 : 1, "0")}
                      </b>
                      <span className="text-lg font-semibold text-[#525252]">
                        {lbl}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="mt-1 block text-lg font-medium text-[#525252]">
                  Choose a future date and time to view countdown.
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(
                [
                  [
                    "Update interview",
                    "Apply the agreed schedule change to the interview details.",
                  ],
                  [
                    "Notify stakeholders",
                    "Notify the candidate and panel after the interview details are updated.",
                  ],
                ] as const
              ).map(([aKey, sub]) => (
                <button
                  key={aKey}
                  type="button"
                  aria-pressed={action === aKey}
                  onClick={() => setAction(aKey)}
                  className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border p-2.5 text-left text-lg ${action === aKey
                    ? "border-[#0668E1] bg-[#EEF6FF] text-[#0668E1]"
                    : "border-[#DEEDFF] bg-white text-[#1B1C17]"
                    }`}
                >
                  <strong className="block font-extrabold">{aKey}</strong>
                  <small className="text-lg font-medium opacity-80">
                    {sub}
                  </small>
                </button>
              ))}
            </div>

            {action && (
              <div
                role="status"
                className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] px-3 py-2 text-lg font-semibold text-[#303030]"
              >
                {action === "Update interview"
                  ? "Interview details updated in this preview. No live schedule was changed."
                  : "Stakeholder notification selected in this preview. No message was sent."}
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3 py-2 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
            >
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              <span>Review candidate decision</span>
            </button>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="h-1 bg-[#EEF6FF]">
        <div
          className="h-full bg-[#0668E1] transition-all duration-200"
          style={{ width: `${(step + 1) * 25}%` }}
        />
      </div>

      <div className="border-t border-[#DEEDFF] bg-[#F8FBFF] px-5 py-2.5 text-lg font-medium text-[#727272]">
        Illustrative preview · Actions here do not update or notify anyone.
      </div>
    </aside>
  );
}
