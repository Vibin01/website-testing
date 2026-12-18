import type { RoleAlignmentPageData } from "@/components/role-alignment/types";

const EMPLOYER_REGISTER_URL = "https://employer.connectec.app/register";

export const employerAlignmentPageData: RoleAlignmentPageData = {
  roleId: "employer",
  hero: {
    eyebrow: "Connect EC® · Employer Alignment System",
    titleLine1: "Hiring Strategy,",
    titleAccent: "Aligned.",
    lead: "Keep targets, execution signals, evaluations and hiring transitions connected as business conditions change.",
    primaryCta: {
      label: "Create an Employer Account",
      href: EMPLOYER_REGISTER_URL,
      external: true,
    },
    secondaryCtaLabel: "Explore the four leadership views",
    trust: "Free account registration · Feature access depends on your plan.",
    journeyAriaLabel: "Interactive employer hiring direction journey",
    journeyGroupAriaLabel: "Select a hiring stage",
    journeyHeading: "Hiring direction, connected across",
    journeyFooter: "Direction stays connected from target to hiring.",
    stages: [
      {
        index: "01",
        label: "Target",
        kicker: "TARGET → EVALUATION",
        title: "Translate hiring targets into execution priorities.",
        description:
          "Compare targets with current position load, hiring progress and the capacity needed for the next decision.",
      },
      {
        index: "02",
        label: "Evaluation",
        kicker: "EVALUATION → SELECTION",
        title: "Make evaluation outcomes easier to interpret.",
        description:
          "Review hiring signals, feedback patterns and decision consistency before moving candidates forward.",
      },
      {
        index: "03",
        label: "Selection",
        kicker: "SELECTION → HIRING",
        title: "Keep selection connected to commitment.",
        description:
          "Recognize changing candidate responses and offer risks while there is still time to follow up.",
      },
      {
        index: "04",
        label: "Hiring",
        kicker: "HIRING → JOINING",
        title: "Support continuity through joining.",
        description:
          "Review engagement, joining progress and changes that may affect the transition from accepted offer to actual joining.",
      },
    ],
  },
  reality: {
    eyebrow: "The changing business environment",
    title: "Markets shift. Priorities evolve. Opportunities fluctuate.",
    lead: "Business conditions change while targets, open roles and hiring plans continue. Leaders need to understand how those changes affect execution and the decisions that follow.",
    cards: [
      {
        id: "market",
        badge: "01 · MARKET",
        title: "Markets shift",
        description:
          "Competition, compensation expectations and talent availability influence hiring feasibility.",
        icon: "market",
      },
      {
        id: "direction",
        badge: "02 · DIRECTION",
        title: "Priorities evolve",
        description:
          "Business needs, position urgency and hiring capacity change while targets remain in view.",
        icon: "direction",
      },
      {
        id: "execution",
        badge: "03 · EXECUTION",
        title: "Opportunities fluctuate",
        description:
          "Roles open, recruiters pursue candidates and pipelines progress at different speeds.",
        icon: "execution",
      },
    ],
    bridge:
      "Hiring continuity is tested when business priorities, execution conditions and hiring decisions begin to drift apart.",
    changeStrip: {
      ariaLabel: "Signals changing across employer hiring",
      label: "Across hiring",
      values: ["Roles Open", "Recruiters Pursue", "Pipelines Move"],
    },
  },
  continuity: {
    eyebrow: "EMPLOYER CONTINUITY",
    titleLine1: "Hiring Moves.",
    titleAccent: "Alignment Can Drift.",
    lead: "Targets, evaluation, selection and hiring can progress while market conditions, operational realities and candidate commitment change. Leadership needs the visibility to recognize drift before it affects what follows.",
    experienceAriaLabel: "Interactive employer hiring continuity comparison",
    tabs: [
      {
        id: "separate",
        tabNumber: "01",
        tabTitle: "Activities Progress",
        tabSubtitle: "Independent hiring activity",
        stateOverline: "STATE 01 · ACTIVITIES PROGRESS",
        title: "Hiring activities keep moving.",
        description:
          "Targets are defined, evaluations progress, selections are made and positions move toward closure—often through different teams, priorities and decision timelines.",
        note: "Activity alone does not establish a coherent hiring direction.",
        diagramLabel: "HIRING ACTIVITIES",
        kind: "flow-detached",
        nodes: [
          { step: "01", title: "Target", meta: "Quarterly direction" },
          { step: "02", title: "Evaluation", meta: "Review" },
          { step: "03", title: "Selection", meta: "Decisions" },
          { step: "04", title: "Hiring", meta: "Joining" },
        ],
        diagramFooter: "Four activities · Different operating conditions",
      },
      {
        id: "vulnerable",
        tabNumber: "02",
        tabTitle: "Alignment Drifts",
        tabSubtitle: "Direction and outcomes at risk",
        stateOverline: "STATE 02 · ALIGNMENT DRIFTS",
        title: "Conditions change. Direction becomes less reliable.",
        description:
          "Targets may outpace available capacity, evaluations can vary across teams and accepted offers may no longer reflect current candidate commitment.",
        note: "Unrecognized changes can weaken hiring continuity across stages.",
        diagramLabel: "WHERE CONTINUITY IS TESTED",
        kind: "risk-rows",
        rows: [
          {
            step: "01",
            transition: "Target → Evaluation",
            detail: "Feasibility and readiness",
            tag: "Feasibility",
          },
          {
            step: "02",
            transition: "Evaluation → Selection",
            detail: "Decision consistency and clarity",
            tag: "Consistency",
          },
          {
            step: "03",
            transition: "Selection → Hiring",
            detail: "Commitment and joining visibility",
            tag: "Commitment",
          },
        ],
      },
      {
        id: "connected",
        tabNumber: "03",
        tabTitle: "Alignment Sustained",
        tabSubtitle: "Visibility enables intervention",
        stateOverline: "STATE 03 · ALIGNMENT SUSTAINED",
        title: "Direction adapts. Decisions remain connected.",
        description:
          "Leaders compare targets with execution signals, investigate change, promote consistent evaluation and identify interventions that help protect hiring transitions.",
        note: "Alignment is sustained through visibility, decisions and timely intervention.",
        diagramLabel: "ONE CONNECTED HIRING DIRECTION",
        kind: "flow-connected",
        nodes: [
          { step: "01", title: "Target", meta: "Feasibility" },
          { step: "02", title: "Evaluation", meta: "Consistency" },
          { step: "03", title: "Selection", meta: "Clarity" },
          { step: "04", title: "Hiring", meta: "Continuity" },
        ],
        diagramFooterSteps: ["Visibility", "Leadership action", "Continuity"],
      },
    ],
    prioritiesEyebrow: "THE FOUR CONNECTED LEADERSHIP PRIORITIES",
    prioritiesTitle: "Four Priorities. One Connected Hiring Direction.",
    prioritiesLead:
      "Calibrate, diagnose, standardize and protect as hiring conditions change.",
    prioritiesAriaLabel: "Four connected employer leadership views",
    priorities: [
      {
        index: "01",
        href: "#calibrate",
        stage: "TARGET & EXECUTION",
        title: "Calibrate",
        description:
          "Evaluate target feasibility, position load and execution pace.",
        result: "Clearer recovery direction",
      },
      {
        index: "02",
        href: "#diagnose",
        stage: "FRICTION & MOMENTUM",
        title: "Diagnose",
        description: "Identify decline signals and roles needing attention.",
        result: "Informed intervention",
      },
      {
        index: "03",
        href: "#standardize",
        stage: "EVALUATION & DECISIONS",
        title: "Standardize",
        description:
          "Support consistent evaluations and candidate communication.",
        result: "Decision consistency",
      },
      {
        index: "04",
        href: "#protect",
        stage: "OFFERS & JOINING",
        title: "Protect",
        description: "Recognize transition risks and sustain engagement.",
        result: "Joining continuity",
        isFinal: true,
      },
    ],
  },
  solutions: {
    eyebrow: "The Employer Alignment System",
    title: "Four Leadership Views. Seven Connected Solutions.",
    lead: "Calibrate targets, diagnose hiring friction, standardize evaluation and protect transitions—with seven connected solutions.",
    jumpLabel: "Start with a leadership question",
    regionAriaLabel: "Employer leadership views",
    cards: [
      {
        id: "calibrate",
        category: "01 · Calibrate",
        symbol: "↗",
        title: "Calibrate",
        headline: "See the Gap. Calibrate the Path.",
        dimension: "Target & Exploration Alignment",
        description:
          "Compare hiring targets, forecasts and execution conditions to identify where adjustments may improve target achievement.",
        answersRow:
          "Are we on track to meet our hiring targets? What can close the gap?",
        seeRow:
          "Target–forecast gap · Hiring pressure · Position load · Conversion strength · Hiring velocity.",
        actRow:
          "Evaluate recovery paths · Adjust priorities · Rebalance execution capacity.",
        outcomeRow:
          "A clearer recovery path and more predictable hiring direction.",
        connectedLinksTitle: "Connected solutions",
        connectedLinks: [
          {
            label: "Easy Calibrator",
            href: "/solutions/employer-alignment-system/improve-hiring-target-achievement",
          },
          {
            label: "Easy Explorer",
            href: "/solutions/employer-alignment-system/analyze-hiring-workload-and-velocity",
          },
        ],
      },
      {
        id: "diagnose",
        category: "02 · Diagnose",
        symbol: "◉",
        title: "Diagnose",
        headline: "Diagnose What Outcomes Do Not Explain.",
        dimension: "Signal & Momentum Alignment",
        description:
          "Identify the drivers behind changing hiring outcomes and the roles losing momentum.",
        answersRow:
          "What is driving hiring friction? Which roles need attention now?",
        seeRow:
          "Decline reasons · Compensation and process signals · Active and stalled roles · Timelines and ownership.",
        actRow:
          "Investigate misalignment · Prioritize critical roles · Coordinate recovery actions.",
        outcomeRow:
          "Better-informed decisions and stronger hiring momentum.",
        connectedLinksTitle: "Connected solutions",
        connectedLinks: [
          {
            label: "Easy Navigator",
            href: "/solutions/employer-alignment-system/identify-hiring-misalignment-signals",
          },
          {
            label: "Easy Role Tracker",
            href: "/solutions/employer-alignment-system/track-hiring-progress-and-bottlenecks",
          },
        ],
      },
      {
        id: "standardize",
        category: "03 · Standardize",
        symbol: "✓",
        title: "Standardize",
        headline: "One Organization. One Evaluation Standard.",
        dimension: "Evaluation & Communication Alignment",
        description:
          "Review evaluation patterns and support consistent recruiter communication across hiring stages.",
        answersRow:
          "Are evaluation outcomes and candidate updates consistent across stages?",
        seeRow:
          "Resume and interview outcomes · Feedback patterns · Decision status · Communication templates.",
        actRow:
          "Review inconsistencies · Support standardized communication · Strengthen decision follow-through.",
        outcomeRow:
          "More consistent evaluations, clearer decisions and candidate communication.",
        connectedLinksTitle: "Connected solutions",
        connectedLinks: [
          {
            label: "Easy Evaluator",
            href: "/solutions/employer-alignment-system/standardize-hiring-communication",
          },
        ],
      },
      {
        id: "protect",
        category: "04 · Protect",
        symbol: "◇",
        title: "Protect",
        headline: "Protect Every Critical Hiring Transition.",
        dimension: "Predictive & Engagement Alignment",
        description:
          "Recognize participation and commitment risks while supporting engagement from offer acceptance through joining.",
        answersRow:
          "Which interviews or offers need attention? Are accepted candidates staying engaged?",
        seeRow:
          "Participation risk · Intervention windows · Commitment signals · Post-offer engagement.",
        actRow:
          "Prioritize timely follow-up · Coordinate recruiter intervention · Support post-offer engagement.",
        outcomeRow:
          "Earlier intervention and more reliable hiring transitions.",
        connectedLinksTitle: "Connected solutions",
        connectedLinks: [
          {
            label: "Easy Predictor",
            href: "/solutions/employer-alignment-system/predict-hiring-drop-offs-early",
          },
          {
            label: "Easy Facilitator",
            href: "/solutions/employer-alignment-system/improve-offer-acceptance-to-joining",
          },
        ],
      },
    ],
  },
  questions: {
    eyebrow: "Choose your starting point",
    title: "Begin with the hiring question in front of you.",
    lead: "Four leadership views work together without requiring a fixed sequence. Start with the decision, friction or hiring transition that needs attention.",
    items: [
      {
        num: "01",
        href: "#calibrate",
        question:
          "Are our hiring targets realistic under current conditions?",
        productLabel: "Calibrate · Easy Calibrator + Easy Explorer",
      },
      {
        num: "02",
        href: "#diagnose",
        question:
          "What is driving hiring friction, and which roles are slowing?",
        productLabel: "Diagnose · Easy Navigator + Easy Role Tracker",
      },
      {
        num: "03",
        href: "#standardize",
        question: "Are evaluations and candidate updates consistent?",
        productLabel: "Standardize · Easy Evaluator",
      },
      {
        num: "04",
        href: "#protect",
        question:
          "Which interviews, offers or joining transitions are at risk?",
        productLabel: "Protect · Easy Predictor + Easy Facilitator",
      },
    ],
  },
  closing: {
    eyebrow: "Connect EC® · Employer Alignment System",
    title: "Direction Creates Momentum.",
    lead: "Direction sets hiring in motion. Alignment keeps targets, decisions and transitions connected.",
    highlightTop: "Recognize Drift. Intervene in Time.",
    highlightBottom: "Preserve Hiring Continuity.",
    highlightAriaLabel: "Employer alignment closing message",
    primaryCta: {
      label: "Create an Employer Account",
      href: EMPLOYER_REGISTER_URL,
      external: true,
    },
    secondaryCtaLabel: "Explore the four leadership views",
    trustText: "Free account registration · Feature access depends on your plan.",
    trustLink: {
      label: "Compare employer plans",
      href: "/hiring-platform-pricing",
    },
  },
};
