export type RolePressureIconKey =
  | "conversations"
  | "interviews"
  | "opportunities"
  | "positions"
  | "panels"
  | "schedules"
  | "market"
  | "direction"
  | "execution";

export type RoleJourneyStage = {
  index: string;
  label: string;
  kicker: string;
  title: string;
  description: string;
};

export type RolePressureCard = {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: RolePressureIconKey;
};

export type WorkflowNodeItem = {
  step: string;
  title: string;
  meta: string;
};

export type RiskRowItem = {
  step: string;
  transition: string;
  detail: string;
  tag: string;
};

export type ContinuityStateTab =
  | {
      id: "separate";
      tabNumber: string;
      tabTitle: string;
      tabSubtitle: string;
      stateOverline: string;
      title: string;
      description: string;
      note: string;
      diagramLabel: string;
      kind: "flow-detached";
      nodes: WorkflowNodeItem[];
      diagramFooter: string;
    }
  | {
      id: "vulnerable";
      tabNumber: string;
      tabTitle: string;
      tabSubtitle: string;
      stateOverline: string;
      title: string;
      description: string;
      note: string;
      diagramLabel: string;
      kind: "risk-rows";
      rows: RiskRowItem[];
    }
  | {
      id: "connected";
      tabNumber: string;
      tabTitle: string;
      tabSubtitle: string;
      stateOverline: string;
      title: string;
      description: string;
      note: string;
      diagramLabel: string;
      kind: "flow-connected";
      nodes: WorkflowNodeItem[];
      diagramFooterSteps: [string, string, string];
    };

export type RolePriorityCard = {
  index: string;
  href: string;
  stage: string;
  title: string;
  description: string;
  result: string;
  isFinal?: boolean;
};

export type RoleSolutionLink = {
  label: string;
  href: string;
  external?: boolean;
  ariaLabel?: string;
};

export type RoleSolutionCard = {
  id: string;
  category: string;
  symbol: string;
  title: string;
  headline: string;
  dimension: string;
  description: string;
  answersRow?: string;
  seeRow: string;
  actRow: string;
  outcomeRow: string;
  ctaLink?: RoleSolutionLink;
  connectedLinksTitle?: string;
  connectedLinks?: RoleSolutionLink[];
};

export type RoleQuestionItem = {
  num: string;
  href: string;
  question: string;
  productLabel: string;
};

export type RoleAlignmentPageData = {
  roleId: "candidate" | "recruiter" | "employer";
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    lead: string;
    primaryCta: {
      label: string;
      href: string;
      external?: boolean;
    };
    secondaryCtaLabel: string;
    trust: string;
    journeyAriaLabel: string;
    journeyGroupAriaLabel: string;
    journeyHeading: string;
    journeyFooter: string;
    stages: RoleJourneyStage[];
  };
  reality: {
    eyebrow: string;
    title: string;
    lead: string;
    cards: RolePressureCard[];
    bridge: string;
    changeStrip?: {
      ariaLabel: string;
      label: string;
      values: string[];
    };
  };
  continuity: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    lead: string;
    experienceAriaLabel: string;
    tabs: [ContinuityStateTab, ContinuityStateTab, ContinuityStateTab];
    prioritiesEyebrow: string;
    prioritiesTitle: string;
    prioritiesLead: string;
    prioritiesAriaLabel: string;
    priorities: RolePriorityCard[];
  };
  solutions: {
    eyebrow: string;
    title: string;
    lead: string;
    jumpLabel: string;
    regionAriaLabel: string;
    cards: RoleSolutionCard[];
  };
  questions: {
    eyebrow: string;
    title: string;
    lead: string;
    items: RoleQuestionItem[];
  };
  closing: {
    eyebrow: string;
    title: string;
    lead: string;
    highlightTop: string;
    highlightBottom: string;
    highlightAriaLabel?: string;
    primaryCta: {
      label: string;
      href: string;
      external?: boolean;
    };
    secondaryCtaLabel: string;
    trustText: string;
    trustLink?: {
      label: string;
      href: string;
    };
  };
};
