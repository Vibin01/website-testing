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

const ROLES = [
  {
    title: "Data Engineer",
    code: "EC-ROLE-1042",
    recruiter: "Nisha Rao",
    initials: "NR",
    location: "Chennai",
    posted: "4 Nov",
    positions: 6,
    days: 5,
    close: 18,
    schedules: 14,
    view: "active" as const,
  },
  {
    title: "Software Engineer",
    code: "EC-ROLE-1098",
    recruiter: "Karan Shah",
    initials: "KS",
    location: "Bengaluru",
    posted: "12 Nov",
    positions: 3,
    days: 6,
    close: 32,
    schedules: 9,
    view: "active" as const,
  },
  {
    title: "Gen AI Developer",
    code: "EC-ROLE-1124",
    recruiter: "Divya Menon",
    initials: "DM",
    location: "Chennai",
    posted: "28 Oct",
    positions: 6,
    days: 46,
    close: 14,
    schedules: 0,
    view: "stalled" as const,
  },
  {
    title: "UI/UX Designer",
    code: "EC-ROLE-1156",
    recruiter: "Nisha Rao",
    initials: "NR",
    location: "Bengaluru",
    posted: "3 Nov",
    positions: 2,
    days: 29,
    close: 21,
    schedules: 0,
    view: "stalled" as const,
  },
];

type RoleView = "overview" | "active" | "stalled";
type IntentKey = "status" | "prioritize" | "action" | "progress" | "latest";

const VIEW_CONFIG: Record<
  RoleView,
  {
    label: string;
    caption: string;
    fields: { label: string; key: keyof (typeof ROLES)[number]; unit?: string }[];
  }
> = {
  overview: {
    label: "Role Overview",
    caption:
      "All open requirements with assigned recruiter, location and posted date.",
    fields: [
      { label: "Job Title", key: "title" },
      { label: "Job Code", key: "code" },
      { label: "Recruiter", key: "recruiter" },
      { label: "Location", key: "location" },
      { label: "Posted Date", key: "posted" },
    ],
  },
  active: {
    label: "Active Roles",
    caption:
      "Review active requirements through positions, timing and schedules.",
    fields: [
      { label: "Job Title", key: "title" },
      { label: "Job Code", key: "code" },
      { label: "Positions", key: "positions", unit: "positions" },
      { label: "Days Open", key: "days", unit: "days" },
      { label: "Time to Close", key: "close", unit: "days" },
      { label: "Schedules", key: "schedules" },
    ],
  },
  stalled: {
    label: "Stalled Roles",
    caption: "Bring stalled requirements into focus with role and timing context.",
    fields: [
      { label: "Job Title", key: "title" },
      { label: "Job Code", key: "code" },
      { label: "Positions", key: "positions", unit: "positions" },
      { label: "Days Open", key: "days", unit: "days" },
      { label: "Time to Close", key: "close", unit: "days" },
    ],
  },
};

function getIntentText(intent: IntentKey, roleTitle: string) {
  switch (intent) {
    case "status":
      return `Sharing the current status for the ${roleTitle}. Please add the latest update for this role.`;
    case "prioritize":
      return `Please prioritize the ${roleTitle} and share the current status and next update.`;
    case "action":
      return `Please review the ${roleTitle} and share the immediate follow-up planned for this requirement.`;
    case "progress":
      return `Please provide a progress update for the ${roleTitle}, including the current status.`;
    case "latest":
      return `Please share the latest update for the ${roleTitle}.`;
  }
}

const INTENTS: { key: IntentKey; label: string }[] = [
  { key: "status", label: "Share current status" },
  { key: "prioritize", label: "Prioritize immediately" },
  { key: "action", label: "Take immediate action" },
  { key: "progress", label: "Provide progress update" },
  { key: "latest", label: "Share latest update" },
];

const CHALLENGE_CARDS = [
  {
    tag: "01 · Status",
    title: "Open does not mean progressing.",
    copy: "An open requirement confirms that hiring is incomplete—not that the next recruitment step is moving.",
  },
  {
    tag: "02 · Momentum",
    title: "Roles progress at different speeds.",
    copy: "Roles with the same open status can have very different activity, days open and time-to-close conditions.",
  },
  {
    tag: "03 · Ownership",
    title: "Attention needs an accountable owner.",
    copy: "When the roles needing attention are visible, leadership can direct follow-up to the assigned recruiter rather than treating every vacancy alike.",
  },
];

const STEPS = [
  {
    tag: "01 · Locate",
    title: "See the open-role landscape.",
    copy: "Start with Job Title, Job Code, location, posting date and assigned recruiter to identify the relevant requirement.",
  },
  {
    tag: "02 · Review",
    title: "Read the operating context.",
    copy: "Use positions, days open, time to close and available schedules to understand the role’s reported progress.",
  },
  {
    tag: "03 · Distinguish",
    title: "Separate active from stalled roles.",
    copy: "Switch views to see which requirements are marked Active or Stalled, without equating all open roles.",
  },
  {
    tag: "04 · Follow Up",
    title: "Connect the role to its owner.",
    copy: "Select a requirement and prepare a role-specific discussion with its assigned recruiter.",
  },
];

const REVEAL_ITEMS: AccordionItemData[] = [
  {
    tag: "Role Overview",
    question: "What requirements are currently open—and who owns them?",
    leftLabel: "What You See",
    leftCopy:
      "Job code, job title, assigned recruiter, location and posted date across open requirements.",
    rightLabel: "What You Can Examine",
    rightCopy:
      "Which open roles need a status discussion, and which recruiter owns the next update?",
  },
  {
    tag: "Active Roles",
    question: "Which requirements are progressing?",
    leftLabel: "What You See",
    leftCopy:
      "Job title, job code, positions, days open, time to close and schedules for Active Roles.",
    rightLabel: "What You Can Examine",
    rightCopy:
      "Which active requirements need monitoring as delivery timelines or workload change?",
  },
  {
    tag: "Stalled Roles",
    question: "Where may momentum need attention?",
    leftLabel: "What You See",
    leftCopy:
      "Job title, job code, positions, days open and time to close for Stalled Roles.",
    rightLabel: "What You Can Examine",
    rightCopy:
      "Which stalled requirements should be prioritized for investigation and recruiter follow-up?",
  },
];

function RoleTrackerWidget() {
  const [view, setView] = useState<RoleView>("overview");
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const [intent, setIntent] = useState<IntentKey>("status");
  const [draft, setDraft] = useState(() =>
    getIntentText("status", ROLES[0].title)
  );
  const [previewShown, setPreviewShown] = useState(false);

  const visibleRoles =
    view === "overview" ? ROLES : ROLES.filter((r) => r.view === view);
  const config = VIEW_CONFIG[view];
  const activeRole = ROLES[selectedRoleIdx] || visibleRoles[0];

  const handleSelectView = (nextView: RoleView) => {
    const nextRows =
      nextView === "overview"
        ? ROLES
        : ROLES.filter((r) => r.view === nextView);
    const nextIdx = ROLES.indexOf(nextRows[0]);
    setView(nextView);
    setSelectedRoleIdx(nextIdx);
    setIntent("status");
    setDraft(getIntentText("status", ROLES[nextIdx].title));
    setPreviewShown(false);
  };

  const handleSelectRole = (idx: number) => {
    setSelectedRoleIdx(idx);
    setDraft(getIntentText(intent, ROLES[idx].title));
    setPreviewShown(false);
  };

  const handleSelectIntent = (nextIntent: IntentKey) => {
    setIntent(nextIntent);
    setDraft(getIntentText(nextIntent, activeRole.title));
    setPreviewShown(false);
  };

  return (
    <EmployerWidgetFrame title="Easy Role Tracker" badge="Illustrative preview">
      <div
        role="group"
        aria-label="Select Role Tracker view"
        className="grid grid-cols-3 gap-1.5 rounded-sm border border-[#DEEDFF] bg-[#F9F9F9] p-1"
      >
        {(["overview", "active", "stalled"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => handleSelectView(v)}
            className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] py-1.5 text-lg font-bold transition-colors sm:text-lg ${
              view === v
                ? "bg-[#0668E1] text-white"
                : "text-[#525252] hover:text-[#0668E1]"
            }`}
          >
            {VIEW_CONFIG[v].label}
          </button>
        ))}
      </div>

      <p className="mt-2.5 min-h-[2.8em] text-lg font-medium text-[#525252]">
        {config.caption}
      </p>

      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable sample roles table"
        className="mt-3 min-h-[224px] overflow-x-auto rounded-sm border border-[#DEEDFF]"
      >
        <table className="w-full min-w-[460px] border-collapse text-left text-lg">
          <thead className="bg-[#EEF6FF] text-[#0668E1]">
            <tr>
              {config.fields.map((f) => (
                <th key={f.label} scope="col" className="px-3 py-2 font-bold">
                  {f.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRoles.map((r) => {
              const globalIdx = ROLES.indexOf(r);
              const isSelected = globalIdx === selectedRoleIdx;
              return (
                <tr
                  key={r.code}
                  className={`border-t border-[#DEEDFF] ${
                    isSelected ? "bg-[#EEF6FF]" : "bg-white hover:bg-[#F8FBFF]"
                  }`}
                >
                  {config.fields.map((f, colIdx) => {
                    const val = r[f.key];
                    const formatted = f.unit ? `${val} ${f.unit}` : val;
                    return (
                      <td key={f.label} className="px-3 py-2 font-medium text-[#303030]">
                        {colIdx === 0 ? (
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelectRole(globalIdx)}
                            className="cursor-pointer text-left font-bold text-[#0668E1] hover:underline"
                          >
                            {formatted}
                          </button>
                        ) : (
                          formatted
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Role Card */}
      <div
        aria-live="polite"
        className="mt-3 rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-3"
      >
        <div className="flex items-center justify-between gap-2">
          <strong className="text-lg font-extrabold text-[#1B1C17]">
            {activeRole.title}
          </strong>
          <span className="rounded-full border border-[#B2D0F6] bg-white px-2.5 py-0.5 text-lg font-bold text-[#0668E1]">
            {config.label}
          </span>
        </div>
        <div className="mt-2 flex min-h-[28px] flex-wrap items-start gap-1.5 text-lg font-semibold text-[#525252]">
          {view === "overview" ? (
            <>
              <span className="rounded-sm bg-white px-2 py-0.5">
                {activeRole.code}
              </span>
              <span className="rounded-sm bg-white px-2 py-0.5">
                {activeRole.recruiter}
              </span>
              <span className="rounded-sm bg-white px-2 py-0.5">
                {activeRole.location}
              </span>
              <span className="rounded-sm bg-white px-2 py-0.5">
                Posted {activeRole.posted}
              </span>
            </>
          ) : (
            <>
              <span className="rounded-sm bg-white px-2 py-0.5">
                {activeRole.positions} positions
              </span>
              <span className="rounded-sm bg-white px-2 py-0.5">
                {activeRole.days} days open
              </span>
              <span className="rounded-sm bg-white px-2 py-0.5">
                {activeRole.close} days to close
              </span>
              {view === "active" && (
                <span className="rounded-sm bg-white px-2 py-0.5">
                  {activeRole.schedules} schedules
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Follow-up Composer slot (grid-stacked so switching views never jumps) */}
      <div className="mt-3 grid">
        <div
          aria-hidden={view !== "stalled"}
          className={`col-start-1 row-start-1 rounded-md border border-[#B2D0F6] bg-[#EEF6FF] p-3.5 ${
            view === "stalled"
              ? ""
              : "pointer-events-none invisible select-none"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#0668E1] text-lg font-extrabold text-white">
              {activeRole.initials}
            </span>
            <div>
              <strong className="block text-lg font-extrabold text-[#1B1C17]">
                {activeRole.recruiter}
              </strong>
              <small className="block text-lg font-medium text-[#525252]">
                Assigned recruiter · {activeRole.title}
              </small>
            </div>
          </div>

          <p className="mt-3 text-lg font-bold uppercase tracking-wider text-[#0668E1]">
            Draft a recruiter follow-up
          </p>

          <div
            role="group"
            aria-label="Choose a recruiter feedback prompt"
            className="mt-1.5 flex flex-wrap gap-1.5"
          >
            {INTENTS.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={intent === item.key}
                onClick={() => handleSelectIntent(item.key)}
                className={`cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-2 py-1 text-lg font-bold ${
                  intent === item.key
                    ? "border-[#0668E1] bg-[#0668E1] text-white"
                    : "border-[#B2D0F6] bg-white text-[#1B1C17]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-2.5 flex flex-col gap-2">
            <textarea
              aria-label="Draft feedback for the assigned recruiter"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setPreviewShown(false);
              }}
              rows={2}
              className="w-full rounded-sm border border-[#B2D0F6] bg-white p-2.5 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
            />
            <button
              type="button"
              onClick={() => setPreviewShown(true)}
              className="w-fit cursor-pointer rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-3 py-1.5 text-lg font-bold text-white hover:bg-[#0668E1]"
            >
              Preview draft
            </button>
          </div>

          {previewShown && (
            <div
              aria-live="polite"
              className="mt-2 rounded-sm border border-[#0668E1]/30 bg-white p-2.5 text-lg font-semibold text-[#1B1C17]"
            >
              Draft to {activeRole.recruiter}: {draft}
            </div>
          )}

          <p className="mt-2 text-lg font-medium text-[#525252]">
            Illustrative only. Role categories and records are examples; no
            draft is sent.
          </p>
        </div>

        {view !== "stalled" && (
          <div className="col-start-1 row-start-1 flex flex-col items-center justify-center rounded-md border border-dashed border-[#B2D0F6] bg-[#F8FBFF] p-6 text-center">
            <strong className="text-lg font-extrabold text-[#1B1C17]">
              Follow-up composer available for stalled roles
            </strong>
            <p className="mt-1.5 max-w-[340px] text-lg font-medium text-[#525252]">
              Select <span className="font-bold text-[#0668E1]">Stalled Roles</span>{" "}
              above to review stalled context and draft a follow-up note for the
              assigned recruiter.
            </p>
          </div>
        )}
      </div>

      <p className="mt-3 text-lg font-medium leading-relaxed text-[#727272]">
        Illustrative sample data. Active/Stalled labels are provided as example
        classifications; the underlying classification rules are not shown.
      </p>
    </EmployerWidgetFrame>
  );
}

export default function RoleTrackerPageClient() {
  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Role Tracker · Momentum Alignment for Employers"
        titleLine1="Hiring Momentum,"
        titleAccent="Aligned."
        leads={[
          <p key="1" className="font-bold text-[#1B1C17]">
            See which open roles are progressing, which require attention, and
            who owns the next follow-up.
          </p>,
          <p key="2">
            Easy Role Tracker organizes requirements into Role Overview, Active
            Roles and Stalled Roles—so hiring leaders can review momentum,
            timing and ownership in one place.
          </p>,
        ]}
        anchorLabel="Explore role momentum"
        anchorHref="#views"
        trustNote="Free account registration · Feature access depends on your plan."
        widget={<RoleTrackerWidget />}
      />

      <EmployerChallengeCards
        eyebrow="The Momentum Challenge"
        title="An open role does not always mean a moving role."
        lead="Role requirements can remain open while their execution conditions diverge. Easy Role Tracker separates active and stalled requirements and keeps ownership and timing visible for review."
        cards={CHALLENGE_CARDS}
        bridge="Momentum Alignment connects role status, operating context and recruiter ownership so attention can be directed where it is needed."
      />

      <EmployerStepsSection
        eyebrow="Momentum Alignment in Action"
        title="See the roles. Separate momentum. Focus the follow-up."
        steps={STEPS}
      />

      <section
        id="views"
        className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="max-w-[780px]">
              <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                What the Dashboard Reveals
              </p>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                Three views. Clearer visibility into role momentum.
              </h2>
            </Reveal>

            <EmployerAccordionList items={REVEAL_ITEMS} defaultOpenIndex={0} />

            <p className="mt-4 text-lg font-medium text-[#525252]">
              <strong className="font-bold text-[#1B1C17]">
                Interpret the status in context:
              </strong>{" "}
              Active and Stalled are supplied role classifications, not an
              explanation of root cause. Role Tracker reveals the condition and
              its ownership; follow-up and diagnosis require human review.
            </p>
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="role-tracker" />

      <EmployerClosingSection
        eyebrow="MOMENTUM ALIGNMENT · EASY ROLE TRACKER"
        title="Bring Role Momentum Into Focus."
        copy="See active and stalled roles, understand timing and ownership, and focus follow-up before delays compound."
        principle="Recognize the Stall. Restore Direction."
      />
    </EmployerPageShell>
  );
}
