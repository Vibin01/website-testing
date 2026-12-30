"use client";

import { useState } from "react";
import { Eye, FileText, Image as ImageIcon, Info, Play, Video } from "lucide-react";
import {
  EmployerChallengeSplit,
  EmployerClosingSection,
  EmployerHeroSection,
  EmployerPageShell,
  EmployerStepsSection,
  EmployerSuiteBar,
} from "@/components/solutions/employer/EmployerSolutionShared";
import { Reveal } from "@/app/home/MotionReveal";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

type VaultKey = "doc" | "pix" | "vid";

interface VaultFileItem {
  name: string;
  type: string;
  size: string;
  added: string;
  title: string;
  details: string;
  art: VaultKey;
}

const VAULT_DATA: Record<
  VaultKey,
  {
    tabCode: string;
    tabLabel: string;
    label: string;
    category: string;
    heading?: string;
    description: string;
    emphasis?: string;
    files: VaultFileItem[];
  }
> = {
  doc: {
    tabCode: "DOC",
    tabLabel: "Documents",
    label: "DOC Vault",
    category: "Joining information",
    description:
      "Employer-uploaded documents recruiters can share with candidates during or after the offer stage.",
    emphasis:
      "Give recruiters approved content that sustains meaningful candidate interaction throughout the joining window.",
    files: [
      {
        name: "Joining_Guide_Sample.pdf",
        type: "PDF",
        size: "1.8 MB",
        added: "Added 2 days ago",
        title: "Joining information",
        details:
          "A sample document preview for employer-provided joining guidance.",
        art: "doc",
      },
      {
        name: "Offer_Overview_Sample.pdf",
        type: "PDF",
        size: "940 KB",
        added: "Added 5 days ago",
        title: "Offer overview",
        details: "A sample document preview for clear offer-stage information.",
        art: "doc",
      },
    ],
  },
  pix: {
    tabCode: "PIX",
    tabLabel: "Images",
    label: "PIX Vault",
    category: "Sample preview",
    heading: "Workplace imagery",
    description:
      "Approved workplace, team and culture imagery for recruiter-led candidate communication.",
    files: [
      {
        name: "Workplace_Overview_Sample.jpg",
        type: "JPG",
        size: "3.2 MB",
        added: "Added yesterday",
        title: "Workplace overview",
        details:
          "A sample image preview introducing the workplace and its environment.",
        art: "pix",
      },
      {
        name: "Team_Culture_Sample.png",
        type: "PNG",
        size: "2.4 MB",
        added: "Added 4 days ago",
        title: "Team and culture",
        details: "A sample image preview for employer culture and team context.",
        art: "pix",
      },
    ],
  },
  vid: {
    tabCode: "VID",
    tabLabel: "Videos",
    label: "VID Vault",
    category: "Sample preview",
    heading: "Employer video",
    description:
      "Approved leadership, culture or onboarding videos available to recruiters.",
    files: [
      {
        name: "Welcome_to_Our_Team_Sample.mp4",
        type: "MP4",
        size: "24 MB",
        added: "Added 3 days ago",
        title: "Welcome to our team",
        details:
          "A sample video poster for employer welcome or onboarding content.",
        art: "vid",
      },
      {
        name: "Leadership_Message_Sample.mp4",
        type: "MP4",
        size: "31 MB",
        added: "Added 6 days ago",
        title: "A message from leadership",
        details:
          "A sample video poster for leadership context recruiters may share.",
        art: "vid",
      },
    ],
  },
};

const STEPS = [
  {
    tag: "01 · Read",
    title: "Review the joining context",
    copy: "Review accepted offers, joining dates and the recruiter responsible for the transition.",
  },
  {
    tag: "02 · Prioritize",
    title: "Prioritize relevant follow-up",
    copy: "Consider active-offer risk signals and approaching joining dates to decide which candidates need a timely conversation.",
  },
  {
    tag: "03 · Equip",
    title: "Equip recruiter communication",
    copy: "Make employer-approved documents, workplace images and videos available to support relevant recruiter-led communication.",
  },
];

const DASHBOARD_VIEWS = [
  {
    tag: "Offer Risk Distribution",
    title: "Where should attention be concentrated?",
    visible:
      "Active offers grouped by recorded risk levels, providing context for post-offer attention.",
    enables:
      "Focus post-offer attention on current exposure instead of treating every accepted candidate alike.",
  },
  {
    tag: "Early Intervention Queue",
    title: "Which joining windows need attention?",
    visible:
      "Candidates approaching joining, time remaining, offered date, joining date and assigned recruiter.",
    enables:
      "Prioritize transitions where timely recruiter action still fits within the available joining window.",
  },
  {
    tag: "Recruiter Ownership",
    title: "Who is responsible for follow-up?",
    visible:
      "The recruiter assigned to each candidate alongside the candidate’s joining context and transition details.",
    enables:
      "Keep responsibility connected to each transition and direct leadership attention where support is needed.",
  },
  {
    tag: "Content Vaults",
    title: "What can recruiters use to continue engagement?",
    visible:
      "DOC, PIX and VID vaults, along with recent file names and the dates they were added.",
    enables:
      "Find approved content for recruiter-led communication in one employer-controlled location.",
  },
];

const VAULT_CARDS = [
  {
    tag: "DOC Vault",
    title: "Documents for the joining window",
    copy: "Employer-uploaded documents recruiters can share with candidates during or after the offer stage.",
  },
  {
    tag: "PIX Vault",
    title: "Workplace and culture imagery",
    copy: "Organize approved workplace, team and culture imagery that helps candidates build familiarity with the employer.",
  },
  {
    tag: "VID Vault",
    title: "Video for richer context",
    copy: "Provide leadership, culture, workplace or onboarding videos that can support richer post-offer communication.",
  },
];

function VaultArtwork({ type, title }: { type: VaultKey; title: string }) {
  if (type === "pix") {
    return (
      <div className="flex h-36 w-full flex-col items-center justify-center rounded-md border border-[#B2D0F6] bg-[#EEF6FF] p-3 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-white text-[#0668E1] shadow-web-mini">
          <ImageIcon className="size-6" aria-hidden="true" />
        </div>
        <span className="mt-3 text-lg font-extrabold uppercase tracking-widest text-[#0668E1]">
          TEAM · WORKPLACE · CULTURE
        </span>
      </div>
    );
  }

  if (type === "vid") {
    return (
      <div className="flex h-36 w-full flex-col items-center justify-center rounded-md bg-[#0668E1] p-3 text-white shadow-inner">
        <span className="flex size-12 items-center justify-center rounded-full border border-white/35 bg-white/15">
          <Play className="ml-0.5 size-5 fill-white text-white" aria-hidden="true" />
        </span>
        <span className="mt-2.5 text-lg font-bold uppercase tracking-widest text-[#DEEDFF]">
          Employer Video Sample
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-36 w-full flex-col justify-between rounded-md border border-[#B2D0F6] bg-white p-3.5 shadow-web-mini">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-extrabold tracking-widest text-[#0668E1]">
          CONNECT EC®
        </span>
        <FileText className="size-4 text-[#0668E1]" aria-hidden="true" />
      </div>
      <div>
        <small className="block text-sm font-bold uppercase tracking-wider text-[#727272]">
          OFFER-TO-JOINING RESOURCE
        </small>
        <h5 className="exo-2 mt-0.5 text-lg font-extrabold text-[#1B1C17]">
          {title}
        </h5>
      </div>
      <div className="flex items-center justify-between border-t border-[#DEEDFF] pt-1.5">
        <span className="h-1.5 w-16 rounded-full bg-[#DEEDFF]" />
        <span className="rounded-sm bg-[#E8F7EF] px-1.5 py-0.5 text-lg font-extrabold uppercase text-[#19734A]">
          APPROVED SAMPLE
        </span>
      </div>
    </div>
  );
}

function FacilitatorVaultWidget() {
  const [activeVault, setActiveVault] = useState<VaultKey>("doc");
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [modalFile, setModalFile] = useState<VaultFileItem | null>(null);

  const vault = VAULT_DATA[activeVault];
  const file = vault.files[activeFileIndex] || vault.files[0];

  const handleSelectVault = (key: VaultKey) => {
    setActiveVault(key);
    setActiveFileIndex(0);
  };

  return (
    <>
      <section
        id="facilitator-preview"
        aria-labelledby="vault-widget-title"
        className="relative mt-10 overflow-hidden rounded-md border border-[#B2D0F6] bg-white shadow-web-medium lg:mt-0"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#DEEDFF] bg-[#F2F8FF] px-5 pt-5 pb-4 text-[#1B1C17]">
          <div className="min-w-0 flex-1">
            <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
              Easy Facilitator · Interactive preview
            </p>
            <h3
              id="vault-widget-title"
              className="exo-2 mt-0.5 text-h5 font-extrabold text-[#1B1C17]"
            >
              Employer Content Vaults
            </h3>
            <p className="mt-1 text-lg font-medium text-[#525252]">
              Explore how approved employer content supports relevant
              recruiter-led communication during the joining window.
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-sm border border-[#B2D0F6] bg-white px-2.5 py-1 text-sm font-bold text-[#0668E1]">
            Employer-approved content
          </span>
        </div>

        <div className="p-[clamp(14px,calc(20/1920*100vw),20px)]">
          {/* Toolbar */}
          <div className="flex flex-col items-start gap-2">
            <div
              role="group"
              aria-label="Choose an employer content vault"
              className="grid w-full grid-cols-3 gap-1.5"
            >
              {(["doc", "pix", "vid"] as const).map((k) => {
                const v = VAULT_DATA[k];
                const isSelected = activeVault === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectVault(k)}
                    className={`card-hover-shadow inline-flex h-8 sm:h-9 lg:h-10 min-h-0 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[clamp(6px,calc(8/1920*100vw),8px)] border px-3 text-sm font-bold leading-none transition-colors ${
                      isSelected
                        ? "border-[#0668E1] bg-[#0668E1] text-white"
                        : "border-[#DEEDFF] bg-white text-[#525252] hover:border-[#B2D0F6] hover:text-[#0668E1]"
                    }`}
                  >
                    <span className="opacity-80">{v.tabCode}</span>
                    <span>{v.tabLabel}</span>
                  </button>
                );
              })}
            </div>
            <span className="block w-full text-lg font-medium text-[#727272]">
              Illustrative files · Preview the vault experience
            </span>
          </div>

          {/* Stacked Vault Workspace (matches mobile layout across all viewports) */}
          <div className="mt-4 grid grid-cols-1 gap-4">
            <aside
              aria-label="Sample vault files"
              className="min-w-0 overflow-hidden rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#DEEDFF] pb-2">
                <h4 className="text-lg font-extrabold uppercase tracking-wider text-[#1B1C17]">
                  Recently added
                </h4>
                <span className="text-lg font-bold text-[#0668E1]">
                  {vault.files.length} sample files
                </span>
              </div>

              <div className="mt-2.5 grid gap-2">
                {vault.files.map((item, idx) => {
                  const selected = idx === activeFileIndex;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setActiveFileIndex(idx);
                        setDetailsOpen(false);
                      }}
                      className={`flex w-full min-w-0 cursor-pointer items-center gap-2.5 overflow-hidden rounded-sm border p-2.5 text-left transition-colors ${
                        selected
                          ? "border-[#0668E1] bg-white shadow-web-mini"
                          : "border-[#DEEDFF] bg-white/60 hover:border-[#B2D0F6]"
                      }`}
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-[#EEF6FF] text-sm font-extrabold text-[#0668E1]">
                        {item.type}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-[#1B1C17]">
                          {item.name}
                        </span>
                        <span className="block truncate text-sm font-medium text-[#727272]">
                          {item.added}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <div
              aria-live="polite"
              className="flex min-w-0 flex-col rounded-md border border-[#DEEDFF] bg-[#F8FBFF] p-3.5"
            >
              <div className="flex items-start justify-between gap-2 border-b border-[#DEEDFF] pb-2.5">
                <div className="grid min-w-0 flex-1">
                  {(["doc", "pix", "vid"] as const).map((k) => {
                    const v = VAULT_DATA[k];
                    const f = v.files[k === activeVault ? activeFileIndex : 0] || v.files[0];
                    const isCurrent = k === activeVault;
                    return (
                      <div
                        key={k}
                        aria-hidden={!isCurrent}
                        className={`col-start-1 row-start-1 min-w-0 ${
                          isCurrent
                            ? ""
                            : "pointer-events-none invisible select-none"
                        }`}
                      >
                        <p className="truncate text-lg font-bold uppercase tracking-wider text-[#0668E1]">
                          {v.label} · {v.category}
                        </p>
                        <h4 className="truncate text-lg font-extrabold text-[#1B1C17]">
                          {f.name}
                        </h4>
                      </div>
                    );
                  })}
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#E8F7EF] px-2.5 py-0.5 text-lg font-bold text-[#19734A]">
                  Approved sample
                </span>
              </div>

              <div className="mt-3">
                <VaultArtwork type={file.art} title={file.title} />
              </div>

              <div className="mt-3 grid">
                {(["doc", "pix", "vid"] as const).map((k) => {
                  const v = VAULT_DATA[k];
                  const isCurrent = k === activeVault;
                  return (
                    <div
                      key={k}
                      aria-hidden={!isCurrent}
                      className={`col-start-1 row-start-1 space-y-1.5 text-lg font-medium leading-relaxed text-[#303030] ${
                        isCurrent
                          ? ""
                          : "pointer-events-none invisible select-none"
                      }`}
                    >
                      {v.heading && (
                        <h5 className="font-extrabold text-[#1B1C17]">
                          {v.heading}
                        </h5>
                      )}
                      <p className="text-sm leading-relaxed">{v.description}</p>
                      {v.emphasis && (
                        <p className="text-sm font-bold leading-relaxed text-[#0668E1]">
                          {v.emphasis}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 flex flex-wrap content-start gap-2 text-lg font-bold text-[#525252]">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-white px-3 py-1">
                  <span className="size-1.5 rounded-full bg-[#19734A]" />
                  Approved sample
                </span>
                <span className="rounded-sm bg-white px-3 py-1">
                  {file.type}
                </span>
                <span className="rounded-sm bg-white px-3 py-1">
                  {file.size}
                </span>
                <span className="rounded-sm bg-white px-3 py-1">
                  {file.added}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setModalFile(file)}
                  className="card-hover-shadow inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] px-3.5 text-lg font-bold text-white"
                >
                  <Eye className="size-3.5" aria-hidden="true" />
                  <span>Preview file</span>
                </button>
                <button
                  type="button"
                  aria-expanded={detailsOpen}
                  onClick={() => setDetailsOpen((p) => !p)}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#B2D0F6] bg-white px-3.5 text-lg font-bold text-[#0668E1] hover:bg-[#EEF6FF]"
                >
                  <Info className="size-3.5" aria-hidden="true" />
                  <span>{detailsOpen ? "Hide details" : "File details"}</span>
                </button>
              </div>

              {detailsOpen && (
                <div className="mt-2.5 rounded-sm border border-[#DEEDFF] bg-white p-2.5 text-lg font-medium text-[#303030]">
                  <strong className="block font-bold text-[#1B1C17]">
                    {file.name}
                  </strong>
                  <span>{file.details}</span>
                  <span className="mt-1 block text-[#727272]">
                    Format: {file.type} · Size: {file.size} · {file.added} ·
                    Sample status: approved
                  </span>
                </div>
              )}
            </div>
          </div>

          <p className="mt-3 text-lg font-medium text-[#727272]">
            File names, previews, formats, sizes and added dates are
            illustrative. The buttons demonstrate preview interactions; they do
            not share or send files.
          </p>
        </div>
      </section>

      <Dialog
        open={Boolean(modalFile)}
        onOpenChange={(open) => !open && setModalFile(null)}
      >
        <DialogContent className="max-w-[460px] rounded-md border border-[#B2D0F6] bg-white p-5">
          <DialogTitle className="exo-2 text-h5 font-extrabold text-[#1B1C17]">
            {modalFile?.name || "Sample file preview"}
          </DialogTitle>
          {modalFile && (
            <div className="mt-3">
              <VaultArtwork type={modalFile.art} title={modalFile.title} />
              <p className="mt-3 text-lg font-medium text-[#525252]">
                Illustrative preview only · The file shown is a sample
                representation.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function FacilitatorPageClient() {
  return (
    <EmployerPageShell>
      <EmployerHeroSection
        eyebrow="Easy Facilitator · Facilitation Alignment for Employers"
        titleLine1="Offer-to-Joining,"
        titleAccent="Aligned."
        leads={[
          <p key="1">
            Keep employer-approved content, recruiter ownership and candidate
            communication connected from offer acceptance to joining.
          </p>,
          <p key="2">
            Easy Facilitator equips recruiters with relevant documents, images
            and videos for candidate engagement, while employers retain
            visibility into post-offer priorities and joining transitions.
          </p>,
        ]}
        anchorLabel="Explore facilitation in action"
        anchorHref="#how"
        trustNote="Free account registration · Feature access depends on your plan."
        gridClass="lg:grid-cols-[0.88fr_1.12fr]"
        widget={<FacilitatorVaultWidget />}
      />

      <EmployerChallengeSplit
        eyebrow="The commitment challenge"
        title={
          <>
            The offer is accepted.
            <br />
            The transition is still active.
          </>
        }
        lead="Acceptance records a decision at one point in time. The joining date may still be days or weeks away, while questions, circumstances and engagement continue to change."
        body={
          <p>
            When the offer status stays accepted but candidate questions,
            recruiter follow-up and joining conditions change, the transition
            needs active coordination.{" "}
            <strong className="font-bold text-[#1B1C17]">
              Easy Facilitator
            </strong>{" "}
            supports recruiter-led
            engagement with approved employer content and clear ownership.
          </p>
        }
      />

      <EmployerStepsSection
        eyebrow="Facilitation Alignment"
        title="Equip Recruiters. Sustain Engagement. Support Joining."
        lead="Keep the accepted offer connected to relevant employer communication, focused recruiter follow-up and the joining commitment throughout the post-offer window."
        steps={STEPS}
      />

      <section
        id="dashboard"
        className="scroll-mt-24 w-full bg-[#F2F8FF] py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="w-full">
                <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                  What the Dashboard Reveals
                </span>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Four Views.{" "}
                  <span className="text-[#0668E1]">
                    One Connected Post-Offer Picture.
                  </span>
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Each view connects a practical follow-up need to the information
                  and resources available to the employer and recruiter.
                </p>
              </Reveal>

              <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {DASHBOARD_VIEWS.map((view, i) => (
                  <Reveal key={view.tag} delay={i * 0.06} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(14px,calc(20/1920*100vw),20px)] text-[#1B1C17] shadow-web-medium">
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[4px] bg-[#0668E1]"
                      />
                      <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                        {view.tag}
                      </span>
                      <h3 className="exo-2 mt-1 text-h5 font-extrabold text-[#1B1C17]">
                        {view.title}
                      </h3>

                      <div className="mt-auto grid grid-cols-1 gap-2.5 pt-3.5 sm:grid-cols-2">
                        <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5">
                          <b className="block text-lg font-extrabold uppercase tracking-widest text-[#0668E1]">
                            Makes visible
                          </b>
                          <p className="mt-1 text-lg font-medium leading-snug text-[#303030]">
                            {view.visible}
                          </p>
                        </div>

                        <div className="rounded-sm border border-[#DEEDFF] bg-[#F2F8FF] p-2.5">
                          <b className="block text-lg font-extrabold uppercase tracking-widest text-[#0668E1]">
                            Enables
                          </b>
                          <p className="mt-1 text-lg font-medium leading-snug text-[#303030]">
                            {view.enables}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
          </div>
        </div>
      </section>

      <section
        id="shared-content"
        className="scroll-mt-24 w-full bg-white py-[clamp(40px,calc(78/1920*100vw),78px)]"
      >
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
            <Reveal className="w-full">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                Shared Employer Content
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                Approved Employer Content.{" "}
                <span className="text-[#0668E1]">
                  Relevant Recruiter Follow-Through.
                </span>
              </h2>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-md md:grid-cols-3">
              {VAULT_CARDS.map((card, i) => (
                <Reveal key={card.tag} delay={i * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-md border border-[#DEEDFF] bg-white p-[clamp(18px,calc(26/1920*100vw),26px)] shadow-web-mini">
                    <p className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                      {card.tag}
                    </p>
                    <h3 className="exo-2 mt-2 text-h5 font-extrabold text-[#1B1C17]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xl font-medium leading-relaxed text-[#525252]">
                      {card.copy}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mt-5 text-lg font-medium leading-relaxed text-[#525252]">
              Vault content supports recruiter-led engagement. The value comes
              from choosing content relevant to the candidate and the
              transition—not from sending more material indiscriminately.
            </p>
          </div>
        </div>
      </section>

      <EmployerSuiteBar activeKey="facilitator" />

      <EmployerClosingSection
        eyebrow="FACILITATION ALIGNMENT · EASY FACILITATOR"
        title="Keep the Joining Journey Connected."
        copy="Give recruiters approved content to address candidate questions, sustain relevant communication and support the transition from acceptance to Day One."
        principle="Equip the Conversation. Protect the Transition."
        secondaryLabel="Explore all seven Employer solutions"
      />
    </EmployerPageShell>
  );
}
