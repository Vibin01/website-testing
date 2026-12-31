import type { RoleAlignmentPageData } from "@/components/role-alignment/types";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.primethic.connectec";

export const candidateAlignmentPageData: RoleAlignmentPageData = {
  roleId: "candidate",
  hero: {
    eyebrow: "Connect EC® · Candidate Alignment System",
    titleLine1: "Career Progress,",
    titleAccent: "Aligned.",
    lead: "Keep interview coordination, employer insights, feedback and offer decisions connected as opportunities and priorities change.",
    primaryCta: {
      label: "Download Connect EC for Free",
      href: PLAY_STORE_URL,
      external: true,
    },
    secondaryCtaLabel: "Explore the four capabilities",
    trust:
      "Android app · Free access for candidates · Built for your career journey.",
    journeyAriaLabel: "Interactive candidate continuity journey",
    journeyGroupAriaLabel: "Select a candidate journey stage",
    journeyHeading: "Seamless continuity across",
    journeyFooter: "Each decision informs what comes next.",
    stages: [
      {
        index: "01",
        label: "Application",
        kicker: "APPLICATION → INTERVIEW",
        title: "Carry opportunity context into interview planning.",
        description:
          "Know which invitation needs your response and keep the role details, time and next steps clear.",
      },
      {
        index: "02",
        label: "Interview",
        kicker: "INTERVIEW → OFFER",
        title: "Learn what follows your interview.",
        description:
          "Review available status updates, keep communication clear and understand the next stage of the opportunity.",
      },
      {
        index: "03",
        label: "Offer",
        kicker: "OFFER → DECISION",
        title: "Choose with your priorities in view.",
        description:
          "Consider the offer against your goals, expectations and circumstances before communicating your decision.",
      },
      {
        index: "04",
        label: "Joining",
        kicker: "DECISION → JOINING",
        title: "Carry your decision into the transition.",
        description:
          "Keep the agreed joining details visible and communicate promptly if plans or circumstances change.",
      },
    ],
  },
  reality: {
    eyebrow: "The changing candidate situation",
    title: "Schedules overlap. Priorities shift. Decisions evolve.",
    lead: "Opportunities progress on different timelines while your availability, career goals and personal circumstances may change. Every new development can reshape your next decision.",
    cards: [
      {
        id: "conversations",
        badge: "01 · CONVERSATIONS",
        title: "Multiple conversations",
        description:
          "Different recruiters and employers share updates, expectations and next steps.",
        icon: "conversations",
      },
      {
        id: "interviews",
        badge: "02 · INTERVIEWS",
        title: "Multiple interviews",
        description:
          "Invitations, preparation and schedule changes compete for your time and attention.",
        icon: "interviews",
      },
      {
        id: "opportunities",
        badge: "03 · OPPORTUNITIES",
        title: "Multiple opportunities",
        description:
          "Roles, expectations and offer timelines may differ as your priorities become clearer.",
        icon: "opportunities",
      },
    ],
    bridge:
      "Candidate continuity is tested whenever schedules, information and decisions need to carry forward to the next stage.",
  },
  continuity: {
    eyebrow: "CANDIDATE CONTINUITY",
    titleLine1: "Opportunities Move.",
    titleAccent: "Alignment Can Drift.",
    lead: "Your applications, interviews and offers can progress even as schedules, expectations and career priorities change. Recognizing these shifts helps keep decisions connected to what matters next.",
    experienceAriaLabel: "Interactive candidate continuity comparison",
    tabs: [
      {
        id: "separate",
        tabNumber: "01",
        tabTitle: "Interactions Progress",
        tabSubtitle: "Parallel opportunities",
        stateOverline: "STATE 01 · WORKFLOWS PROGRESS",
        title: "Your opportunities keep moving.",
        description:
          "Applications, interviews, offers and joining conversations may advance on separate timelines, each with different information and expectations.",
        note: "Progress alone does not guarantee clarity.",
        diagramLabel: "CANDIDATE JOURNEY STAGES",
        kind: "flow-detached",
        nodes: [
          { step: "01", title: "Application", meta: "Role context" },
          { step: "02", title: "Interview", meta: "Preparation" },
          { step: "03", title: "Offer", meta: "Choices" },
          { step: "04", title: "Joining", meta: "Transition" },
        ],
        diagramFooter: "Four stages · Different timelines",
      },
      {
        id: "vulnerable",
        tabNumber: "02",
        tabTitle: "Alignment Drifts",
        tabSubtitle: "Decision clarity at risk",
        stateOverline: "STATE 02 · ALIGNMENT DRIFTS",
        title: "Conditions change. Decisions become harder.",
        description:
          "Overlapping schedules, evolving expectations and delayed responses can make the next step less clear when important changes go unnoticed.",
        note: "Unaddressed changes can weaken continuity between stages.",
        diagramLabel: "WHERE CONTINUITY IS TESTED",
        kind: "risk-rows",
        rows: [
          {
            step: "01",
            transition: "Application → Interview",
            detail: "Invitations, responses and timing",
            tag: "Coordination",
          },
          {
            step: "02",
            transition: "Interview → Offer",
            detail: "Feedback, preparation and expectations",
            tag: "Clarity",
          },
          {
            step: "03",
            transition: "Offer → Joining",
            detail: "Offer decisions and start-date plans",
            tag: "Commitment",
          },
        ],
      },
      {
        id: "connected",
        tabNumber: "03",
        tabTitle: "Alignment Sustained",
        tabSubtitle: "Clearer choices and action",
        stateOverline: "STATE 03 · ALIGNMENT SUSTAINED",
        title: "Changes are understood. Decisions stay connected.",
        description:
          "You can review what has changed, respond intentionally and make timely decisions that support your next career step.",
        note: "Alignment is sustained through awareness, communication and timely decisions.",
        diagramLabel: "ONE CONNECTED CANDIDATE JOURNEY",
        kind: "flow-connected",
        nodes: [
          { step: "01", title: "Application", meta: "Intent" },
          { step: "02", title: "Interview", meta: "Participation" },
          { step: "03", title: "Offer", meta: "Decision" },
          { step: "04", title: "Joining", meta: "Commitment" },
        ],
        diagramFooterSteps: ["Clarity", "Timely decisions", "Continuity"],
      },
    ],
    prioritiesEyebrow: "The Four Connected Priorities",
    prioritiesTitle: "Four Priorities. One Continuous Career Journey.",
    prioritiesLead:
      "Four connected priorities help candidates sustain alignment as opportunities change.",
    prioritiesAriaLabel: "Four connected candidate priorities",
    priorities: [
      {
        index: "01",
        href: "#scheduler",
        stage: "APPLICATION → INTERVIEW",
        title: "Coordinate",
        description: "Keep interview plans, responses and changes clear.",
        result: "Interview readiness",
      },
      {
        index: "02",
        href: "#reviewer",
        stage: "BEFORE THE INTERVIEW",
        title: "Prepare",
        description:
          "Use verified employer insights and real-time reviewer conversations to prepare.",
        result: "Informed preparation",
      },
      {
        index: "03",
        href: "#evaluator",
        stage: "INTERVIEW → NEXT STEP",
        title: "Learn",
        description:
          "Learn from feedback shared with you and identify your next steps.",
        result: "Clearer progression",
      },
      {
        index: "04",
        href: "#facilitator",
        stage: "OFFER → JOINING",
        title: "Decide",
        description:
          "Compare opportunities and communicate offer decisions in time.",
        result: "Decision confidence",
        isFinal: true,
      },
    ],
  },
  solutions: {
    eyebrow: "The Candidate Alignment System",
    title: "Four capabilities. One connected journey.",
    lead: "Coordinate interviews, prepare with credible employer insights, learn from shared feedback and make informed offer decisions as opportunities change.",
    jumpLabel: "Start with a candidate question",
    regionAriaLabel: "Candidate capabilities",
    cards: [
      {
        id: "scheduler",
        category: "01 · Coordinate",
        symbol: "↔",
        title: "Easy Scheduler",
        headline: "Stay Ready for Every Interview.",
        dimension: "Coordination Alignment",
        description:
          "Keep invitations, interview schedules, and responses organized across opportunities—and stay informed when schedules change.",
        seeRow:
          "Interview invitations, schedule updates and response status.",
        actRow:
          "Accept, decline or request rescheduling, and communicate changes promptly.",
        outcomeRow: "More reliable interview coordination.",
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC on Google Play for Easy Scheduler",
        },
      },
      {
        id: "reviewer",
        category: "02 · Prepare",
        symbol: "◎",
        title: "Easy Reviewer",
        headline: "Prepare with Insight You Can Trust.",
        dimension: "Employer Insight Alignment",
        description:
          "Explore verified employer insights, reviewer credibility and firsthand interview experiences to prepare with confidence.",
        seeRow:
          "Verified employer reviews, reviewer credibility, interview experiences and preparation insights.",
        actRow:
          "Chat with reviewers in real time, ask questions and prepare for interviews with clearer context.",
        outcomeRow:
          "More focused preparation and clearer employer understanding.",
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC on Google Play for Easy Reviewer",
        },
      },
      {
        id: "evaluator",
        category: "03 · Learn",
        symbol: "✓",
        title: "Easy Evaluator",
        headline: "Feedback Should Explain More Than the Outcome.",
        dimension: "Evaluation Alignment",
        description:
          "Use candidate-visible feedback across resume, interview and offer stages to understand outcomes and identify improvement opportunities.",
        seeRow:
          "Resume, interview and offer-stage feedback shared with you, plus communicated decision status.",
        actRow:
          "Understand shared feedback, identify improvement areas and prepare for the next opportunity.",
        outcomeRow: "Clearer learning and more informed next steps.",
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC on Google Play for Easy Evaluator",
        },
      },
      {
        id: "facilitator",
        category: "04 · Decide",
        symbol: "◇",
        title: "Easy Facilitator",
        headline: "An Offer Decision Is More Than Yes or No.",
        dimension: "Decision Alignment",
        description:
          "Compare opportunities, review offer details and use evaluation time to make a decision aligned with your priorities.",
        seeRow:
          "Offer details, opportunity comparisons, evaluation time and recruiter conversations.",
        actRow:
          "Compare options; accept, evaluate or decline offers; and communicate decisions clearly.",
        outcomeRow: "More confident and timely offer decisions.",
        ctaLink: {
          label: "Open Connect EC app",
          href: PLAY_STORE_URL,
          external: true,
          ariaLabel: "Open Connect EC on Google Play for Easy Facilitator",
        },
      },
    ],
  },
  questions: {
    eyebrow: "Choose your starting point",
    title: "Begin with the career question in front of you.",
    lead: "Choose the opportunity or decision that needs your attention. Each capability helps you understand what matters and respond to the next step.",
    items: [
      {
        num: "01",
        href: "#scheduler",
        question: "Which interviews need my response or a schedule update?",
        productLabel: "Easy Scheduler",
      },
      {
        num: "02",
        href: "#reviewer",
        question: "What can verified reviewers tell me about this employer?",
        productLabel: "Easy Reviewer",
      },
      {
        num: "03",
        href: "#evaluator",
        question:
          "What does my shared feedback tell me, and what can I improve?",
        productLabel: "Easy Evaluator",
      },
      {
        num: "04",
        href: "#facilitator",
        question:
          "Which offer best fits my priorities, and when should I decide?",
        productLabel: "Easy Facilitator",
      },
    ],
  },
  closing: {
    eyebrow: "Connect EC® · Candidate Alignment System",
    title: "Confidence Creates Momentum.",
    lead: "Clarity guides your decisions. Alignment keeps every transition connected.",
    highlightTop: "See Clearly. Act Confidently.",
    highlightBottom: "Keep Career Progress Moving.",
    highlightAriaLabel: "Candidate alignment closing message",
    primaryCta: {
      label: "Download Connect EC for Free",
      href: PLAY_STORE_URL,
      external: true,
    },
    secondaryCtaLabel: "Explore the four solutions",
    trustText: "Free access for candidates · Built for your career journey.",
  },
};
