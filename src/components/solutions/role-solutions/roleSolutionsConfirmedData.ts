import type { RoleSolutionConfig } from "./RoleSolutionShared";

export const ROLE_SOLUTIONS_CONFIRMED: Record<
  "recruiter-alignment-system" | "candidate-alignment-system",
  Record<string, RoleSolutionConfig>
> = {
  "recruiter-alignment-system": {
    "collect-interview-feedback": {
      role: "recruiter",
      slug: "collect-interview-feedback",
      metadata: {
        title: "Easy Evaluator for Recruiters | Connect EC",
        description:
          "Bring panel feedback, decision readiness and candidate communication into one connected recruiter workflow with Easy Evaluator.",
      },
      hero: {
        eyebrow: "Feedback Alignment · Easy Evaluator",
        titleLine1: "Feedback,",
        titleAccent: "Aligned.",
        lead: "Bring panel feedback, decision readiness and candidate communication into one connected recruiter workflow.",
        secondaryLabel: "See how feedback connects",
        secondaryHref: "#feedback-flow",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
      challenge: {
        eyebrow: "The feedback challenge",
        titleLine1: "The Interview Ends.",
        titleLine2: "The Decision Still Needs Follow-Through.",
        lead: "After an interview, fragmented panel inputs, incomplete evaluations and delayed candidate updates can stall the next action.",
        cards: [
          {
            num: "01",
            label: "FRAGMENTED FEEDBACK",
            title: "The Interview Ends. Inputs Scatter.",
            copy: "Panel recommendations and skill competency feedback can remain spread across conversations, emails and messages.",
          },
          {
            num: "02",
            label: "DELAYED DECISIONS",
            title: "Feedback Waits. The Outcome Waits with It.",
            copy: "Incomplete panel inputs can delay decision readiness and prevent the candidate from progressing toward an outcome.",
          },
          {
            num: "03",
            label: "DELAYED COMMUNICATION",
            title: "The Decision Is Ready. The Message Still Waits.",
            copy: "Even when the outcome is clear, candidate communication can stall when recruiters prepare messages separately.",
          },
        ],
        bridge:
          "Easy Evaluator keeps recorded feedback, decision readiness and candidate communication connected—without making the hiring decision automatically.",
      },
      workflow: {
        id: "feedback-flow",
        eyebrow: "Evaluation Alignment · Four recruiter actions",
        title: "Bring Feedback into Focus. Keep Decisions Moving.",
        lead: "Review structured evaluation inputs, see what remains outstanding, record the outcome and prepare relevant candidate communication.",
        cards: [
          {
            step: "01 · COLLECT",
            title: "Bring Panel Evaluations Together.",
            copy: "Capture panel recommendations and skill competency through structured evaluation inputs.",
            see: [
              "Panel recommendations",
              "Skill competency",
              "Evaluation inputs",
            ],
            act: [
              "Review panel feedback",
              "Compare competency inputs",
              "Keep evaluations together",
            ],
          },
          {
            step: "02 · TRACK",
            title: "Recognize What Is Still Pending.",
            copy: "See which panel evaluations are complete, pending or require follow-up.",
            see: [
              "Completed feedback",
              "Pending feedback",
              "Evaluation progress",
            ],
            act: [
              "Identify missing inputs",
              "Focus follow-up",
              "Keep evaluation moving",
            ],
          },
          {
            step: "03 · DECIDE",
            title: "Support a Clear Outcome.",
            copy: "Use panel recommendations and competency feedback to inform an explicitly recorded recruiter decision.",
            see: [
              "Panel recommendations",
              "Skill competency",
              "Decision readiness",
            ],
            act: [
              "Review feedback",
              "Record Shortlist, On Hold, Reject or Offer",
              "Progress the candidate",
            ],
          },
          {
            step: "04 · COMMUNICATE",
            title: "Communicate with Consistency.",
            copy: "Use built-in, outcome-specific templates. Employer-specific customization depends on the employer subscription plan.",
            see: [
              "Candidate outcome",
              "Structured reason",
              "Outcome-specific template",
            ],
            act: [
              "Choose an outcome template",
              "Add a reason or next step when needed",
              "Communicate the outcome",
            ],
          },
        ],
      },
      sequence: {
        id: "alignment",
        eyebrow: "EVALUATION CONTINUITY",
        title: "An Evaluation Is Recorded. The Next Action Still Matters.",
        lead: "Completing an interview does not complete the hiring decision. Easy Evaluator connects panel inputs with a recorded outcome and prepares recruiter communication; Easy Facilitator supports engagement after an offer is accepted.",
        steps: [
          {
            num: "01",
            label: "Collect",
            sub: "Bring structured panel evaluations together",
          },
          {
            num: "02",
            label: "Review",
            sub: "Compare recommendations and spot pending inputs",
          },
          {
            num: "03",
            label: "Decide",
            sub: "Record Shortlist, On Hold, Reject or Offer clearly",
          },
          {
            num: "04",
            label: "Communicate",
            sub: "Prepare consistent outcome-specific candidate updates",
          },
        ],
        bridge:
          "A decision moves hiring forward when the candidate knows what happens next.",
      },
      closing: {
        eyebrow: "EASY EVALUATOR · FEEDBACK ALIGNMENT",
        title: "Keep Evaluation Outcomes Moving.",
        principle: "Review the Feedback. Communicate the Decision.",
        copy: "Connect completed panel evaluations, outstanding inputs and outcome-specific templates so the next candidate update is clear.",
        secondaryLabel: "Explore Recruiter Alignment",
        secondaryHref: "/recruiter-alignment-system",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
    },

    "improve-offer-to-joining-conversion": {
      role: "recruiter",
      slug: "improve-offer-to-joining-conversion",
      metadata: {
        title: "Easy Facilitator for Recruiters | Connect EC",
        description:
          "Keep recruiter communication, employer-approved resources and joining updates connected from offer acceptance through Day One.",
      },
      hero: {
        eyebrow: "Commitment Alignment · Easy Facilitator",
        titleLine1: "Candidate Commitment,",
        titleAccent: "Aligned.",
        lead: "Keep recruiter communication, employer-approved resources and joining updates connected from offer acceptance through Day One.",
        secondaryLabel: "See how joining connects",
        secondaryHref: "#commitment-flow",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
      challenge: {
        eyebrow: "The commitment challenge",
        titleLine1: "The Offer Is Accepted.",
        titleLine2: "The Transition Is Not Complete.",
        lead: "An accepted offer records a decision. Joining still depends on communication, relevant information and timely responses as circumstances change.",
        cards: [
          {
            num: "01",
            label: "POST-OFFER SILENCE",
            title: "The Offer Is Accepted. Conversation Fades.",
            copy: "Recruiter-candidate communication can become less active after offer acceptance.",
          },
          {
            num: "02",
            label: "FRAGMENTED ENGAGEMENT",
            title: "Information Is Shared. Connection Remains Scattered.",
            copy: "Joining information, organizational content, and conversations can remain spread across different channels.",
          },
          {
            num: "03",
            label: "UNCERTAIN JOINING",
            title: "Acceptance Is Visible. Joining Is Not Yet Certain.",
            copy: "Joining dates, weakening engagement, or unclear follow-through can make the transition difficult to assess.",
          },
        ],
        bridge:
          "Commitment begins to weaken after acceptance when communication, engagement, or joining changes lose connection to what follows.",
      },
      workflow: {
        id: "commitment-flow",
        eyebrow: "Four actions · One connected joining flow",
        title: "Keep the offer-to-joining journey connected.",
        lead: "Support the next recruiter action with relevant conversations, approved employer content and up-to-date joining information.",
        cards: [
          {
            step: "01 · CONNECT",
            title: "Keep the Conversation Active.",
            copy: "Use the candidate record to support post-offer communication with welcome messages and relevant updates.",
            see: [
              "Recruiter-candidate conversation",
              "Post-offer updates",
              "Candidate responses",
            ],
            act: [
              "Send a welcome message",
              "Share relevant updates",
              "Keep communication active",
            ],
          },
          {
            step: "02 · INFORM",
            title: "Keep Joining Information Together.",
            copy: "Share the information candidates need as they move toward joining.",
            see: [
              "Joining information",
              "Shared documents",
              "Organizational updates",
            ],
            act: [
              "Share documents",
              "Provide joining information",
              "Keep updates accessible",
            ],
          },
          {
            step: "03 · FAMILIARIZE",
            title: "Bring the Organization Closer.",
            copy: "Share relevant content that builds familiarity with the organization before joining.",
            see: [
              "Team introductions",
              "Workplace content",
              "Approved DOC, PIX and VID resources",
            ],
            act: [
              "Share relevant content",
              "Build familiarity",
              "Strengthen post-offer connection",
            ],
          },
          {
            step: "04 · CONFIRM",
            title: "Keep the Joining Commitment Current.",
            copy: "Review joining dates, candidate responses and transition updates as circumstances change.",
            see: [
              "Joining date",
              "Joining status",
              "Candidate responsiveness",
            ],
            act: [
              "Confirm joining",
              "Update joining date when required",
              "Keep transition current",
            ],
          },
        ],
      },
      sequence: {
        id: "alignment",
        eyebrow: "JOINING CONTINUITY",
        title: "Offer Acceptance Is a Decision. Engagement Must Continue.",
        lead: "Easy Facilitator helps recruiters maintain communication, share employer-approved resources and keep joining updates visible. Easy Predictor identifies emerging risk; Facilitator supports the conversations and context that follow.",
        steps: [
          { num: "01", label: "Accept" },
          { num: "02", label: "Connect" },
          { num: "03", label: "Engage" },
          { num: "04", label: "Join" },
        ],
        bridge:
          "Post-offer messages, shared resources, candidate responses, and joining status stay connected to the accepted offer—from acceptance through confirmed joining.",
      },
      closing: {
        eyebrow: "EASY FACILITATOR · COMMITMENT ALIGNMENT",
        title: "Keep the Joining Journey Connected.",
        principle: "Sustain the Conversation. Support the Transition.",
        copy: "Equip recruiters with employer-approved content, meaningful follow-up and visibility into candidate responses through Day One.",
        secondaryLabel: "Explore Recruiter Alignment",
        secondaryHref: "/recruiter-alignment-system",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
    },

    "predict-interview-no-shows": {
      role: "recruiter",
      slug: "predict-interview-no-shows",
      metadata: {
        title: "Interview Participation, Aligned | Easy Predictor for Recruiters",
        description:
          "See changing interview participation signals while there is still time to reconnect, clarify attendance and adapt the plan with Easy Predictor.",
      },
      hero: {
        eyebrow: "Participation Alignment · Easy Predictor",
        titleLine1: "Interview",
        titleAccent: "Participation, Aligned.",
        lead: "See changing interview participation signals while there is still time to reconnect, clarify attendance and adapt the plan.",
        secondaryLabel: "See how participation connects",
        secondaryHref: "#participation",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
      challenge: {
        eyebrow: "The participation challenge",
        titleLine1: "The Calendar Stays Confirmed. Participation Can Change.",
        lead: "A scheduled interview records an arrangement. Candidate responses and availability can change before the meeting begins—and recruiters need to recognize when a follow-up is warranted.",
        cards: [
          {
            num: "01",
            label: "CHANGING PARTICIPATION",
            title: "The Calendar Says Scheduled. The Situation May Have Changed.",
            copy: "Response timing, reminder engagement, or reschedule behaviour can signal that an upcoming interview needs attention.",
          },
          {
            num: "02",
            label: "LIMITED VISIBILITY",
            title: "Follow-Up Can Start Too Late.",
            copy: "Without an earlier view of participation signals, recruiters may not know which candidates need a timely check-in.",
          },
          {
            num: "03",
            label: "LATE DISCOVERY",
            title: "The No-Show Surfaces When the Panel Is Ready.",
            copy: "Panel time is lost, recruitment teams face more follow-up and possible repeat sourcing, and hiring priorities can be delayed.",
          },
        ],
        bridge:
          "Easy Predictor brings participation signals into view before an interview outcome is known, giving recruiters time to reconnect and coordinate.",
      },
      workflow: {
        id: "participation",
        eyebrow: "Four actions · One earlier view of participation",
        title: "See the Signal. Focus the Follow-Up.",
        lead: "Review emerging participation signals, prioritize interviews needing attention and act before a possible no-show disrupts the schedule.",
        cards: [
          {
            step: "01 · OBSERVE",
            title: "See Participation Before Attendance.",
            copy: "Bring candidate response and engagement patterns into view across upcoming interviews.",
            see: [
              "Response patterns",
              "Reminder engagement",
              "Reschedule behaviour",
            ],
            act: [
              "Review participation signals",
              "Identify unusual patterns",
              "Focus attention where needed",
            ],
          },
          {
            step: "02 · RECOGNIZE",
            title: "Bring Attendance Risk into View.",
            copy: "Identify upcoming interviews where participation may be weakening.",
            see: [
              "Participation signals",
              "Attendance risk",
              "Interviews needing attention",
            ],
            act: [
              "Recognize potential risk",
              "Prioritize interviews",
              "Act earlier",
            ],
          },
          {
            step: "03 · PRIORITIZE",
            title: "Focus Attention Where It Matters.",
            copy: "Use changing participation signals to prioritize follow-up across upcoming interviews.",
            see: [
              "Interviews requiring confirmation",
              "Participation risk",
              "Follow-up priority",
            ],
            act: [
              "Prioritize follow-up",
              "Confirm participation",
              "Focus recruiter attention",
            ],
          },
          {
            step: "04 · PROTECT",
            title: "Intervene Before Disruption.",
            copy: "Act while participation can still be clarified and panel time can still be protected.",
            see: [
              "Attendance risk",
              "Interview timing",
              "Participation status",
            ],
            act: [
              "Intervene earlier",
              "Confirm participation",
              "Protect panel time",
            ],
          },
        ],
      },
      sequence: {
        id: "alignment",
        eyebrow: "PARTICIPATION CONTINUITY",
        title:
          "A Confirmation Reflects Intent. Participation Requires Follow-Through.",
        lead: "An interview may remain confirmed even as candidate intentions or circumstances change. Easy Predictor helps recruiters recognize emerging participation risks and identify when follow-up may be needed; Easy Scheduler supports any resulting schedule changes.",
        steps: [
          { num: "01", label: "Monitor" },
          { num: "02", label: "Recognize" },
          { num: "03", label: "Reconnect" },
          { num: "04", label: "Adapt" },
        ],
        bridge:
          "Recognizing a change before the interview creates an opportunity to act—not a guarantee of attendance.",
      },
      closing: {
        eyebrow: "EASY PREDICTOR · PARTICIPATION ALIGNMENT",
        title: "See Participation Risk Before the Interview Breaks.",
        principle: "Recognize the Signal. Act in Time.",
        copy: "Focus recruiter follow-up where participation may be changing—and give candidates and panels an opportunity to adapt before interview time.",
        secondaryLabel: "Explore Recruiter Alignment",
        secondaryHref: "/recruiter-alignment-system",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
    },

    "manage-interview-scheduling": {
      role: "recruiter",
      slug: "manage-interview-scheduling",
      metadata: {
        title: "Easy Scheduler for Recruiters | Connect EC",
        description:
          "Keep interview schedules, candidate responses and panel availability connected so changes lead to clear recruiter action.",
      },
      hero: {
        eyebrow: "Coordination Alignment · Easy Scheduler",
        titleLine1: "Interview",
        titleAccent: "Coordination, Aligned.",
        lead: "Keep interview schedules, candidate responses and panel availability connected—so changes lead to clear recruiter action.",
        secondaryLabel: "See how coordination connects",
        secondaryHref: "#coordination",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
      challenge: {
        eyebrow: "The coordination challenge",
        titleLine1: "One Interview. Several Moving Parts.",
        lead: "Even a confirmed interview can need attention when availability shifts, responses are pending or details change.",
        cards: [
          {
            num: "01 · MULTIPLE POSITIONS",
            title: "Priorities overlap.",
            copy: "Several hiring needs may compete for recruiter and panel attention at once.",
          },
          {
            num: "02 · MULTIPLE PANELS",
            title: "Availability changes.",
            copy: "Interview plans need to account for the people involved and their changing schedules.",
          },
          {
            num: "03 · MULTIPLE SCHEDULES",
            title: "Responses keep moving.",
            copy: "Accepted, pending and changing responses each call for a clear next step.",
          },
        ],
        bridge:
          "Easy Scheduler brings schedules, responses, panel context and changes into one coordination flow.",
      },
      workflow: {
        id: "coordination",
        eyebrow: "Coordination Alignment",
        title: "Keep every interview handoff connected.",
        lead: "Follow the interview from planning to confirmation, then adjust the next step when a candidate or panel requirement changes.",
        cards: [
          {
            step: "01 · ORGANIZE",
            title: "Keep Interviews on One Timeline.",
            copy: "Review scheduled interviews across roles, candidates and interview panels in one timeline.",
            see: [
              "Interview schedules",
              "Candidate and panel details",
              "Interview details",
            ],
            act: [
              "Review upcoming interviews",
              "Identify what needs attention",
              "Coordinate from one view",
            ],
          },
          {
            step: "02 · TRACK",
            title: "Know Who Has Responded.",
            copy: "Identify accepted invitations and pending responses so follow-up is timely.",
            see: [
              "Interview invitation",
              "Candidate response",
              "Response status",
            ],
            act: [
              "Identify pending responses",
              "Focus follow-up",
              "Keep confirmation visible",
            ],
          },
          {
            step: "03 · CAPTURE",
            title: "Make Every Candidate Decision Visible.",
            copy: "Keep accept, reschedule and decline responses associated with the relevant interview.",
            see: [
              "Candidate decision",
              "Response status",
              "Reschedule request",
            ],
            act: [
              "Recognize candidate intent",
              "Coordinate next step",
              "Respond where needed",
            ],
          },
          {
            step: "04 · SYNCHRONIZE",
            title: "Move Everyone with the Change.",
            copy: "Review updated schedules and coordinate the changes with the people involved.",
            see: [
              "Schedule changes",
              "Updated interview details",
              "Panel updates",
            ],
            act: [
              "Update interview",
              "Coordinate with stakeholders",
              "Keep the current schedule clear",
            ],
          },
        ],
      },
      sequence: {
        id: "alignment",
        eyebrow: "SCHEDULING CONTINUITY",
        title: "A Confirmation Is a Status. Coordination Continues.",
        lead: "When a response or availability changes, the schedule must be reviewed and the next action coordinated. Easy Scheduler keeps those changes visible; Easy Predictor addresses emerging participation risk.",
        steps: [
          { num: "01", label: "Plan" },
          { num: "02", label: "Invite" },
          { num: "03", label: "Respond" },
          { num: "04", label: "Coordinate" },
        ],
      },
      closing: {
        eyebrow: "EASY SCHEDULER · COORDINATION ALIGNMENT",
        title: "Keep the Next Interview Action Clear.",
        principle: "Coordinate the Change. Preserve the Flow.",
        copy: "Connect schedules, candidate responses and panel details so recruiters can respond as interview plans evolve.",
        secondaryLabel: "Explore Recruiter Alignment",
        secondaryHref: "/recruiter-alignment-system",
        trust: "Free access for recruiters · Built for hiring teams.",
      },
    },
  },

  "candidate-alignment-system": {
    "interview-feedback-for-candidates": {
      role: "candidate",
      slug: "interview-feedback-for-candidates",
      metadata: {
        title: "Easy Evaluator for Candidates | Feedback Alignment | Connect EC®",
        description:
          "Understand hiring outcomes and learn from feedback shared with you so you can prepare for what follows with Easy Evaluator.",
      },
      hero: {
        eyebrow: "Evaluation Alignment · Easy Evaluator",
        titleLine1: "Feedback,",
        titleAccent: "Aligned.",
        lead: "Understand hiring outcomes and learn from feedback shared with you—so you can prepare for what follows.",
        secondaryLabel: "See how feedback connects",
        secondaryHref: "#evaluation",
        trust: "Free access for candidates · Learn from available feedback.",
      },
      challenge: {
        eyebrow: "The feedback challenge",
        titleLine1: "The Hiring Process Moves. Candidate Understanding Stalls.",
        lead: "A hiring stage can end while the outcome, the feedback shared with you, or the next step remains unclear.",
        cards: [
          {
            num: "01 · UNCLEAR STATUS",
            title: "The Stage Changes. Waiting Continues.",
            copy: "Candidates can remain uncertain when application, interview, or offer-stage status is not promptly and clearly communicated.",
          },
          {
            num: "02 · LIMITED CONTEXT",
            title: "A Decision Arrives. The Reason Does Not.",
            copy: "Shortlisted, On Hold, or Rejected outcomes may be communicated without enough context to understand what shaped them.",
          },
          {
            num: "03 · DISCONNECTED LEARNING",
            title: "One Stage Ends. Learning Gets Left Behind.",
            copy: "Available resume, interview and offer-stage feedback can remain disconnected from what the candidate needs to understand or improve next.",
          },
        ],
        bridge:
          "Learning becomes harder when an outcome is visible but the explanation shared with you or the next action remains unclear.",
      },
      workflow: {
        id: "evaluation",
        eyebrow: "Four views · One connected learning flow",
        title: "Move from an outcome to what you can learn next.",
        lead: "Easy Evaluator connects recorded outcomes with feedback made available to candidates, helping you understand what follows.",
        cards: [
          {
            step: "01 · OUTCOME",
            title: "Know Where You Stand.",
            copy: "See the hiring outcome communicated at the current stage.",
            see: ["Shortlisted", "On Hold", "Rejected · Decision status"],
            act: [
              "Understand the outcome",
              "Know what it means",
              "See what follows",
            ],
          },
          {
            step: "02 · RESUME",
            title: "Understand the First Evaluation.",
            copy: "Review resume-stage feedback made available to you.",
            see: ["Resume feedback", "Evaluation context", "Improvement areas"],
            act: [
              "Understand the evaluation",
              "Identify improvement areas",
              "Strengthen preparation",
            ],
          },
          {
            step: "03 · INTERVIEW",
            title: "Learn from the Conversation.",
            copy: "Review interview feedback and evaluation factors when shared with you.",
            see: [
              "Interview feedback",
              "Evaluation factors",
              "Performance context",
            ],
            act: [
              "Understand the evaluation",
              "Identify improvement areas",
              "Prepare more effectively",
            ],
          },
          {
            step: "04 · OFFER",
            title: "Understand What Changed.",
            copy: "Understand offer-stage reasons when communicated to you.",
            see: [
              "Offer-stage feedback",
              "Decision outcome",
              "Communicated reasons",
            ],
            act: [
              "Understand what shaped the outcome",
              "Identify relevant learning",
              "Carry learning forward",
            ],
          },
        ],
        bridge:
          "Every outcome, feedback point, and learning stays connected to the stage and opportunity it belongs to—even when that opportunity does not continue.",
      },
      sequence: {
        id: "alignment",
        eyebrow: "EVALUATION CONTINUITY",
        title:
          "An Outcome Tells You Where You Stand. Feedback Helps You Move Forward.",
        lead: "Easy Evaluator connects recorded decisions with feedback shared by the hiring team, so you can understand the outcome and decide how to prepare next.",
        steps: [
          { num: "01", label: "Outcome" },
          { num: "02", label: "Feedback" },
          { num: "03", label: "Understand" },
          { num: "04", label: "Improve" },
        ],
        takeaway:
          "An outcome closes a hiring stage; useful feedback can inform what you do next.",
      },
      closing: {
        eyebrow: "EASY EVALUATOR · EVALUATION ALIGNMENT",
        title: "Turn Available Feedback Into Your Next Step.",
        principle: "Understand the Outcome. Learn What You Can. Move Forward.",
        copy: "Review recorded outcomes and feedback shared with you across resume, interview and offer stages, and use that understanding to prepare for what comes next.",
        secondaryLabel: "Explore Candidate Alignment",
        secondaryHref: "/candidate-alignment-system",
        trust: "Free access for candidates · Built for your career journey.",
      },
    },

    "manage-job-offers": {
      role: "candidate",
      slug: "manage-job-offers",
      metadata: {
        title: "Easy Facilitator for Candidates | Connect EC",
        description:
          "Review offers, communicate your decision, clarify questions and stay connected with the recruiter as joining plans develop.",
      },
      hero: {
        eyebrow: "Decision Alignment · Easy Facilitator",
        titleLine1: "Offer Decisions,",
        titleAccent: "Aligned.",
        lead: "Review offers, communicate your decision, clarify questions and stay connected with the recruiter as joining plans develop.",
        secondaryLabel: "Explore the offer flow",
        secondaryHref: "#facilitator",
        trust: "Free access for candidates · Built for your career journey.",
      },
      challenge: {
        eyebrow: "The decision challenge",
        titleLine1: "Acceptance Is a Decision. Joining Is the Follow-Through.",
        lead: "An offer decision depends on clear information, communicated intent and continued connection—especially when plans change before joining.",
        cards: [
          {
            num: "01 · FRAGMENTED CONTEXT",
            title: "Offers Arrive. Context Scatters.",
            copy: "Offer details, evaluation time, and recruiter conversations can remain spread across opportunities and communication channels.",
          },
          {
            num: "02 · UNCLEAR INTENT",
            title: "More Time Is Needed. Silence Says Nothing.",
            copy: "Candidates may still be evaluating an offer while their continued interest and need for decision time remain unclear to the recruiter.",
          },
          {
            num: "03 · WEAKENING COMMITMENT",
            title: "The Offer Is Accepted. Connection Can Still Weaken.",
            copy: "Post-offer communication, engagement, and joining-date changes, if left unaddressed, can weaken commitment before Day One.",
          },
        ],
        bridge:
          "Decision continuity begins to weaken when offer context, communicated intent, or post-acceptance engagement loses connection to what follows.",
      },
      workflow: {
        id: "facilitator",
        eyebrow: "Four actions · One connected offer-to-joining flow",
        title:
          "Understand your options. Communicate your intent. Stay connected.",
        lead: "Easy Facilitator brings offer details, recruiter conversations and joining information into one connected decision journey.",
        cards: [
          {
            step: "01 · ORGANIZE",
            title: "Bring Every Offer into View.",
            copy: "Keep offer details, status, evaluation time, and related recruiter conversations connected across opportunities.",
            see: [
              "Offer details · Offer status",
              "Evaluation time",
              "Recruiter conversations",
            ],
            act: [
              "Review each offer",
              "Identify what needs attention",
              "Keep context organized",
            ],
          },
          {
            step: "02 · RESPOND",
            title: "Make Your Current Intent Visible.",
            copy: "Choose Accept, Evaluate, or Decline to show whether you are ready to proceed, need more time, or will not continue with this offer.",
            see: [
              "Offer status · Decision deadline",
              "Current response",
              "Next step",
            ],
            act: [
              "Accept · Evaluate · Decline",
              "Make intent visible",
              "Know what follows",
            ],
          },
          {
            step: "03 · CLARIFY",
            title: "Compare Offers. Ask Before You Decide.",
            copy: "Compare offer and joining details, clarify questions through recruiter chat, then decide how to proceed.",
            see: [
              "Selected offer",
              "Competing offer",
              "Recruiter chat · Joining details",
            ],
            act: [
              "Compare opportunities",
              "Ask questions",
              "Accept or decline after clarification",
            ],
          },
          {
            step: "04 · CONTINUE",
            title: "Keep Commitment Connected Through Joining.",
            copy: "After acceptance, stay connected with the recruiter as the journey continues toward Day One.",
            see: [
              "Post-offer communication",
              "Shared content",
              "Joining date · Joining status",
            ],
            act: [
              "Review shared content",
              "Stay connected",
              "Respond to joining changes",
            ],
          },
        ],
        bridge:
          "Every offer, decision, conversation, and commitment stays connected to the opportunity it belongs to—through evaluation, decision, and, when accepted, joining.",
      },
      sequence: {
        id: "alignment",
        eyebrow: "DECISION CONTINUITY",
        title: "Accepting an Offer Is a Decision. Joining Requires Follow-Through.",
        lead: "Easy Facilitator helps you evaluate offers, make your current intent clear and stay connected with the recruiter as circumstances and joining details change.",
        steps: [
          { num: "01", label: "Review" },
          { num: "02", label: "Clarify" },
          { num: "03", label: "Decide" },
          { num: "04", label: "Follow Through" },
        ],
        takeaway:
          "A clear decision establishes direction; staying engaged helps carry that decision toward Day One.",
      },
      closing: {
        eyebrow: "EASY FACILITATOR · DECISION ALIGNMENT",
        title: "Make the Offer Decision Clear. Keep What Follows Connected.",
        principle:
          "Understand the Offer. Communicate Your Intent. Stay Connected.",
        copy: "Review your opportunities, ask the questions that matter and keep joining plans visible after acceptance—so your next step remains clear as circumstances change.",
        secondaryLabel: "Explore Candidate Alignment",
        secondaryHref: "/candidate-alignment-system",
        trust: "Free access for candidates · Built for your career journey.",
      },
    },

    "verified-employer-interview-insights": {
      role: "candidate",
      slug: "verified-employer-interview-insights",
      metadata: {
        title:
          "Easy Reviewer | Employer Insight Alignment for Candidates | Connect EC®",
        description:
          "Explore interview experiences from candidates with verified participation, assess reviewer context and prepare with greater clarity.",
      },
      hero: {
        eyebrow: "Easy Reviewer · Employer Insight Alignment for Candidates",
        titleLine1: "Employer Insight,",
        titleAccent: "Aligned.",
        lead: "Explore interview experiences from candidates with verified participation, assess reviewer context and prepare with greater clarity.",
        secondaryLabel: "Explore the reviewer flow",
        secondaryHref: "#flow",
        trust: "Free access for candidates · Prepare with credible employer insight.",
      },
      challenge: {
        eyebrow: "The insight challenge",
        titleLine1: "Information Is Everywhere. Credibility Is Not.",
        lead: "Interview experiences can help you prepare, but their relevance depends on who shared them and the context behind their account.",
        cards: [
          {
            num: "01 · UNCERTAIN SOURCE",
            title: "A Review Is Visible. Participation Is Not.",
            copy: "Unverified reviews provide little assurance that the reviewer participated in the employer’s interview process.",
          },
          {
            num: "02 · FRAGMENTED CONTEXT",
            title: "Information Is Available. Meaning Is Scattered.",
            copy: "Interview structures, typical questions, and candidate experiences can remain spread across disconnected sources.",
          },
          {
            num: "03 · LIMITED CLARIFICATION",
            title: "The Review Ends. Questions Remain.",
            copy: "Important details can remain unclear when candidates have no way to ask the reviewer for additional context.",
          },
        ],
        bridge:
          "Preparation begins to weaken before the interview—when the source, context, or relevance of available insight remains uncertain.",
      },
      workflow: {
        id: "flow",
        eyebrow: "Four actions · One trusted preparation flow",
        title: "Move from discovering an experience to clarifying what it means.",
        lead: "Easy Reviewer makes Employer Insight Alignment actionable as you assess interview insight and prepare for what may follow.",
        cards: [
          {
            step: "01 · VERIFY",
            title: "Know Who Experienced the Process.",
            copy: "Access reviews from candidates whose participation in the employer’s interview process is verified.",
            see: [
              "Verified participation",
              "Interview experience",
              "Review source",
            ],
            act: [
              "Identify verified experiences",
              "Assess source credibility",
              "Choose relevant insights",
            ],
          },
          {
            step: "02 · ASSESS",
            title: "Read Credibility in Context.",
            copy: "Use visible credibility signals to understand the context behind each reviewer.",
            see: ["Reviewer credibility", "Participation context", "Review context"],
            act: [
              "Assess credibility",
              "Consider relevance",
              "Interpret the experience",
            ],
          },
          {
            step: "03 · UNDERSTAND",
            title: "See What the Interview May Involve.",
            copy: "Explore interview structures, typical questions, and candidate experiences connected to the employer.",
            see: [
              "Interview structure",
              "Typical questions",
              "Candidate experiences",
            ],
            act: [
              "Review relevant insights",
              "Understand what to expect",
              "Focus preparation",
            ],
          },
          {
            step: "04 · CLARIFY",
            title: "Ask What the Review Does Not Explain.",
            copy: "Connect with reviewers when additional context or clarification is required.",
            see: [
              "Reviewer conversation",
              "Existing review context",
              "Unanswered questions",
            ],
            act: [
              "Ask questions",
              "Clarify details",
              "Strengthen preparation",
            ],
          },
        ],
        bridge:
          "Every verified experience, credibility signal, insight, and clarification stays connected to the employer context it belongs to.",
      },
      sequence: {
        id: "alignment",
        eyebrow: "EMPLOYER INSIGHT CONTINUITY",
        title: "A Review Shares an Experience. Context Makes It Useful.",
        lead: "Verified interview participation identifies the reviewer’s connection to the process; credibility signals and clarification help you judge the relevance of an individual experience.",
        steps: [
          { num: "01", label: "Verify" },
          { num: "02", label: "Assess" },
          { num: "03", label: "Understand" },
          { num: "04", label: "Prepare" },
        ],
        takeaway:
          "Verified participation supports source confidence; your preparation still depends on interpreting each experience in context.",
      },
      closing: {
        eyebrow: "EASY REVIEWER · EMPLOYER INSIGHT ALIGNMENT",
        title: "Prepare with Insight You Can Put in Context.",
        principle:
          "Verify the Source. Understand the Experience. Prepare Confidently.",
        copy: "Explore experiences from verified interview participants, review their context and clarify questions before your next interview.",
        secondaryLabel: "Explore Candidate Alignment",
        secondaryHref: "/candidate-alignment-system",
        trust: "Free access for candidates · Built for your career journey.",
      },
    },

    "manage-interview-schedule": {
      role: "candidate",
      slug: "manage-interview-schedule",
      metadata: {
        title:
          "Easy Scheduler | Interview Coordination for Candidates | Connect EC®",
        description:
          "Keep interview invitations, responses and schedule changes connected across opportunities with Easy Scheduler.",
      },
      hero: {
        eyebrow: "Coordination Alignment · Easy Scheduler",
        titleLine1: "Interview",
        titleAccent: "Coordination, Aligned.",
        lead: "Keep interview invitations, responses and schedule changes connected across opportunities—so you can respond confidently and know what happens next.",
        secondaryLabel: "See how it works",
        secondaryHref: "#coordination",
        trust: "Free access for candidates · Built for your career journey.",
      },
      challenge: {
        eyebrow: "The coordination challenge",
        titleLine1: "Scheduled Doesn’t Mean Coordinated.",
        lead: "An interview may appear on the calendar while the response, latest change, or recruiter conversation remains disconnected.",
        cards: [
          {
            num: "01 · SCATTERED SCHEDULES",
            title: "One Interview. Multiple Channels.",
            copy: "Interview invitations and details can remain spread across emails, messages, and calendars.",
          },
          {
            num: "02 · UNCLEAR RESPONSES",
            title: "The Invitation Is Visible. The Decision Is Not.",
            copy: "Accept, Reschedule, and Decline responses become difficult to track across opportunities.",
          },
          {
            num: "03 · MISSED CHANGES",
            title: "The Schedule Moves. The Update Does Not.",
            copy: "Changes can be overlooked when the latest schedule and communication are not kept together.",
          },
        ],
        bridge:
          "An interview stays on track when your response, the latest details and the next action remain connected.",
      },
      workflow: {
        id: "coordination",
        eyebrow: "Four actions · One coordinated interview flow",
        title: "Know what changed. Know what to do next.",
        lead: "Use one connected interview view to review invitations, respond to requests, clarify details and adapt when plans change.",
        cards: [
          {
            step: "01 · ORGANIZE",
            title: "See Every Interview.",
            copy: "Bring upcoming interviews across opportunities into one connected view.",
            see: [
              "Interview schedules",
              "Interview details",
              "Response status",
            ],
            act: [
              "Review upcoming interviews",
              "Identify what needs attention",
              "Stay organized",
            ],
          },
          {
            step: "02 · RESPOND",
            title: "Make What Follows Clear.",
            copy: "Each response makes your decision visible and establishes what should happen next.",
            see: [
              "Interview invitation",
              "Current response",
              "Response status",
            ],
            act: ["Accept", "Reschedule", "Decline"],
          },
          {
            step: "03 · CLARIFY",
            title: "Resolve Details Before They Become Confusion.",
            copy: "Use recruiter chat to clarify the interview schedule, format, or other details connected to the interview.",
            see: [
              "Recruiter conversation",
              "Interview schedule",
              "Interview details",
            ],
            act: [
              "Ask questions",
              "Clarify details",
              "Resolve uncertainty",
            ],
          },
          {
            step: "04 · ADAPT",
            title: "Stay Connected When Plans Change.",
            copy: "Review updated interview details when the recruiter changes the schedule.",
            see: [
              "Schedule changes",
              "Updated details",
              "Latest interview information",
            ],
            act: [
              "Recognize changes",
              "Respond on time",
              "Adjust interview plans",
            ],
          },
        ],
      },
      sequence: {
        id: "alignment",
        eyebrow: "SCHEDULING CONTINUITY",
        title:
          "An Interview Invitation Is a Start. Your Response Keeps It Moving.",
        lead: "Interview plans can change after an invitation is sent. Easy Scheduler keeps your response and the latest details visible, helping you coordinate the next step with the recruiter.",
        steps: [
          { num: "01", label: "Organize" },
          { num: "02", label: "Respond" },
          { num: "03", label: "Clarify" },
          { num: "04", label: "Adapt" },
        ],
        takeaway:
          "A clear response keeps your interview journey moving—even when plans change.",
      },
      closing: {
        eyebrow: "EASY SCHEDULER · COORDINATION ALIGNMENT",
        title: "Keep Every Interview Step Clear.",
        principle: "See Clearly. Respond Confidently. Keep Moving.",
        copy: "Review interview invitations, communicate your response and stay informed when details change—so your next action is easier to take.",
        secondaryLabel: "Explore Candidate Alignment",
        secondaryHref: "/candidate-alignment-system",
        trust: "Free access for candidates · Built for your career journey.",
      },
    },
  },
};
