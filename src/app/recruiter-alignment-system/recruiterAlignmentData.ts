import type { RoleAlignmentPageData } from "@/components/role-alignment/types";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.primethic.connectec";

export const recruiterAlignmentPageData: RoleAlignmentPageData = {
  roleId: "recruiter",
  hero: {
    eyebrow: "Connect EC® · Recruiter Alignment System",
    titleLine1: "Talent Acquisition,",
    titleAccent: "Aligned.",
    lead: "Keep interview coordination, candidate participation, feedback and commitment connected as hiring conditions change.",
    primaryCta: {
      label: "Download Connect EC for Free",
      href: PLAY_STORE_URL,
      external: true,
    },
    secondaryCtaLabel: "Explore the four capabilities",
    trust:
      "Android app · Free access for recruiters · Built for hiring teams.",
    journeyAriaLabel: "Interactive recruiter continuity journey",
    journeyGroupAriaLabel: "Select a hiring stage",
    journeyHeading: "Seamless continuity across hiring stages",
    journeyFooter: "Each stage stays connected to what follows.",
    stages: [
      {
        index: "01",
        label: "Sourcing",
        kicker: "SOURCING → SCHEDULING",
        title: "Carry candidate context into interview planning.",
        description:
          "Position priorities, candidate availability and panel needs shape the schedule that follows.",
      },
      {
        index: "02",
        label: "Scheduling",
        kicker: "SCHEDULING → EVALUATION",
        title: "Carry participation into evaluation.",
        description:
          "Review candidate responses and schedule changes. Reconfirm uncertain participation while time remains to adjust.",
      },
      {
        index: "03",
        label: "Evaluation",
        kicker: "EVALUATION → CLOSURE",
        title: "Close the feedback loop.",
        description:
          "Review panel feedback and communicate the available outcome and next step to the candidate.",
      },
      {
        index: "04",
        label: "Closure",
        kicker: "CLOSURE → JOINING",
        title: "Carry the decision into joining.",
        description:
          "Keep communication, candidate engagement and joining dates visible. Follow up when circumstances or commitments change.",
      },
    ],
  },
  reality: {
    eyebrow: "The changing hiring environment",
    title: "Schedules move. Participation changes. Decisions wait.",
    lead: "Recruiters work across positions, interview panels and schedules while hiring conditions continuously change. Every shift calls for a timely response.",
    cards: [
      {
        id: "positions",
        badge: "01 · POSITIONS",
        title: "Multiple positions",
        description:
          "Open positions compete for attention as hiring priorities and timelines change.",
        icon: "positions",
      },
      {
        id: "panels",
        badge: "02 · PANELS",
        title: "Multiple panels",
        description:
          "Interviewer availability, feedback and decision timelines vary across hiring rounds.",
        icon: "panels",
      },
      {
        id: "schedules",
        badge: "03 · SCHEDULES",
        title: "Multiple schedules",
        description:
          "Candidate responses, interview changes and rescheduling requests affect planned activities.",
        icon: "schedules",
      },
    ],
    bridge:
      "Hiring continuity is tested whenever information, decisions and commitments move from one stage to the next.",
  },
  continuity: {
    eyebrow: "RECRUITER CONTINUITY",
    titleLine1: "Hiring Moves.",
    titleAccent: "Alignment Can Drift.",
    lead: "Recruitment activities can progress even as coordination, participation, feedback and commitment begin to diverge. Recognizing these changes early helps recruiters keep each stage connected to what follows.",
    experienceAriaLabel: "Interactive recruiting continuity comparison",
    tabs: [
      {
        id: "separate",
        tabNumber: "01",
        tabTitle: "Workflows Progress",
        tabSubtitle: "Independent activities",
        stateOverline: "STATE 01 · WORKFLOWS PROGRESS",
        title: "Recruitment activities continue.",
        description:
          "Sourcing, scheduling, evaluation and closure can progress independently, with information and decisions moving between stages.",
        note: "Independent progress does not guarantee alignment.",
        diagramLabel: "RECRUITING WORKFLOWS",
        kind: "flow-detached",
        nodes: [
          { step: "01", title: "Sourcing", meta: "Candidate context" },
          { step: "02", title: "Scheduling", meta: "Interview plans" },
          { step: "03", title: "Evaluation", meta: "Panel input" },
          { step: "04", title: "Closure", meta: "Decision & offer" },
        ],
        diagramFooter: "Four activities · Connections not assured",
      },
      {
        id: "vulnerable",
        tabNumber: "02",
        tabTitle: "Alignment Drifts",
        tabSubtitle: "Continuity at risk",
        stateOverline: "STATE 02 · ALIGNMENT DRIFTS",
        title: "Conditions change. Alignment weakens.",
        description:
          "Candidate responses, interviewer availability and decision timing change. When these shifts are not recognized, the next transition becomes vulnerable.",
        note: "Changes can weaken continuity between stages.",
        diagramLabel: "WHERE CONTINUITY IS TESTED",
        kind: "risk-rows",
        rows: [
          {
            step: "01",
            transition: "Sourcing → Scheduling",
            detail: "Changes in plans and availability",
            tag: "Coordination",
          },
          {
            step: "02",
            transition: "Scheduling → Evaluation",
            detail: "Responses and attendance uncertainty",
            tag: "Participation",
          },
          {
            step: "03",
            transition: "Evaluation → Closure",
            detail: "Pending feedback and communication",
            tag: "Decision",
          },
        ],
      },
      {
        id: "connected",
        tabNumber: "03",
        tabTitle: "Alignment Sustained",
        tabSubtitle: "Visibility and intervention",
        stateOverline: "STATE 03 · ALIGNMENT SUSTAINED",
        title: "Changes become visible. Actions stay connected.",
        description:
          "Recruiters recognize changing signals, coordinate the next action and help preserve continuity across the hiring journey.",
        note: "Alignment is actively sustained through visibility and timely action.",
        diagramLabel: "ONE CONNECTED RECRUITING FLOW",
        kind: "flow-connected",
        nodes: [
          { step: "01", title: "Sourcing", meta: "Context" },
          { step: "02", title: "Scheduling", meta: "Coordination" },
          { step: "03", title: "Evaluation", meta: "Feedback" },
          { step: "04", title: "Closure", meta: "Commitment" },
        ],
        diagramFooterSteps: ["Visibility", "Timely action", "Continuity"],
      },
    ],
    prioritiesEyebrow: "THE FOUR CONNECTED PRIORITIES",
    prioritiesTitle: "Four Priorities. One Continuous Hiring Journey.",
    prioritiesLead:
      "Four practical responses help recruiters sustain alignment as conditions change.",
    prioritiesAriaLabel: "Four connected recruiter priorities",
    priorities: [
      {
        index: "01",
        href: "#scheduler",
        stage: "SOURCING → SCHEDULING",
        title: "Coordinate",
        description: "Keep schedules and participation plans connected.",
        result: "Interview readiness",
      },
      {
        index: "02",
        href: "#predictor",
        stage: "SCHEDULING → EVALUATION",
        title: "Anticipate",
        description: "Recognize participation risks before disruption.",
        result: "Participation reliability",
      },
      {
        index: "03",
        href: "#evaluator",
        stage: "EVALUATION → CLOSURE",
        title: "Evaluate",
        description: "Move feedback toward decisions and communication.",
        result: "Timely decisions",
      },
      {
        index: "04",
        href: "#facilitator",
        stage: "CLOSURE → JOINING",
        title: "Engage",
        description: "Sustain candidate commitment through joining.",
        result: "Joining readiness",
        isFinal: true,
      },
    ],
  },
  solutions: {
    eyebrow: "The Recruiter Alignment System",
    title: "Four capabilities. One connected flow.",
    lead: "Dedicated tools that turn changing hiring conditions into clearer visibility and timely recruiter action.",
    jumpLabel: "Start with a recruiter question",
    regionAriaLabel: "Recruiter solutions",
    cards: [
      {
        id: "scheduler",
        category: "01 · Coordinate",
        symbol: "↔",
        title: "Easy Scheduler",
        headline: "Keep Every Interview Coordinated.",
        dimension: "Coordination Alignment",
        description:
          "Recognize interview scheduling and response changes before they disrupt coordination.",
        seeRow: "Interview schedules, responses and coordination updates.",
        actRow:
          "Manage schedule changes and communicate updates to the relevant participants.",
        outcomeRow: "More reliable interview coordination.",
        connectedLinksTitle: "Connected solution",
        connectedLinks: [
          {
            label: "Easy Scheduler",
            href: "/solutions/recruiter-alignment-system/manage-interview-scheduling",
          },
        ],
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC app for Easy Scheduler (Google Play, new tab)",
        },
      },
      {
        id: "predictor",
        category: "02 · Anticipate",
        symbol: "◉",
        title: "Easy Predictor",
        headline: "Participation Changes Before Attendance Does.",
        dimension: "Participation Alignment",
        description:
          "Identify participation risk and focus follow-up while an intervention window remains.",
        seeRow: "Participation risk signals and available intervention time.",
        actRow:
          "Prioritize follow-up with candidates who may require reconfirmation.",
        outcomeRow: "More reliable interview participation.",
        connectedLinksTitle: "Connected solution",
        connectedLinks: [
          {
            label: "Easy Predictor",
            href: "/solutions/recruiter-alignment-system/predict-interview-no-shows",
          },
        ],
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC app for Easy Predictor (Google Play, new tab)",
        },
      },
      {
        id: "evaluator",
        category: "03 · Evaluate",
        symbol: "✓",
        title: "Easy Evaluator",
        headline: "Move Every Interview Toward an Outcome.",
        dimension: "Feedback Alignment",
        description:
          "Review post-evaluation findings, feedback status and decision readiness.",
        seeRow: "Evaluation analysis, feedback status and hiring decisions.",
        actRow:
          "Use built-in communication templates to share appropriate updates and next steps.",
        outcomeRow: "Timelier feedback and clearer candidate communication.",
        connectedLinksTitle: "Connected solution",
        connectedLinks: [
          {
            label: "Easy Evaluator",
            href: "/solutions/recruiter-alignment-system/collect-interview-feedback",
          },
        ],
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC app for Easy Evaluator (Google Play, new tab)",
        },
      },
      {
        id: "facilitator",
        category: "04 · Engage",
        symbol: "∞",
        title: "Easy Facilitator",
        headline: "Offer Acceptance Is Not Arrival.",
        dimension: "Commitment Alignment",
        description:
          "Keep post-offer communication and joining readiness visible through the transition.",
        seeRow: "Offer acceptance, candidate engagement and joining timelines.",
        actRow:
          "Maintain timely communication and follow up on changes affecting joining readiness.",
        outcomeRow: "More reliable joining.",
        connectedLinksTitle: "Connected solution",
        connectedLinks: [
          {
            label: "Easy Facilitator",
            href: "/solutions/recruiter-alignment-system/improve-offer-to-joining-conversion",
          },
        ],
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC app for Easy Facilitator (Google Play, new tab)",
        },
      },
    ],
  },
  questions: {
    eyebrow: "Choose your starting point",
    title: "Begin with the recruiter question in front of you.",
    lead: "Start with the hiring concern that needs your attention. Each capability helps you identify what matters and act on the next step.",
    items: [
      {
        num: "01",
        href: "#scheduler",
        question:
          "Are candidates and panels aligned on upcoming interviews?",
        productLabel: "Easy Scheduler",
      },
      {
        num: "02",
        href: "#predictor",
        question: "Which upcoming interviews show participation risk?",
        productLabel: "Easy Predictor",
      },
      {
        num: "03",
        href: "#evaluator",
        question:
          "Which evaluations are awaiting feedback, decisions or candidate updates?",
        productLabel: "Easy Evaluator",
      },
      {
        num: "04",
        href: "#facilitator",
        question: "Which accepted candidates need engagement before joining?",
        productLabel: "Easy Facilitator",
      },
    ],
  },
  closing: {
    eyebrow: "Connect EC® · Recruiter Alignment System",
    title: "Execution Creates Momentum.",
    lead: "Execution moves hiring forward. Alignment keeps every transition connected.",
    highlightTop: "Recognize Change. Act in Time.",
    highlightBottom: "Preserve Hiring Continuity.",
    highlightAriaLabel: "Recruiter alignment closing message",
    primaryCta: {
      label: "Download Connect EC for Free",
      href: PLAY_STORE_URL,
      external: true,
    },
    secondaryCtaLabel: "Explore the four solutions",
    trustText: "Free access for recruiters · Built for hiring teams.",
  },
};
