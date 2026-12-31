
export const HeroData = {

  title: "Talent Acquisition, Aligned",
  subTitle: "Seamless Continuity Across",
  stages: [
    {
      id: 1,
      title: "Sourcing",
      icon: "/recruiters/icons/sourcing-icon.svg",
    },
    {
      id: 2,
      title: "Scheduling",
      icon: "/recruiters/icons/scheduling-icon.svg",
    },
    {
      id: 3,
      title: "Evaluation",
      icon: "/recruiters/icons/evaluation-icon.svg",
    },
    {
      id: 4,
      title: "Closure",
      icon: "/recruiters/icons/closure-icon.svg",
    },
  ],
  button_text: "Download Connect EC for Free",
  button_link: "https://play.google.com/store/apps/details?id=com.primethic.connectec",

};

export const signalFlowData = {
  title: "The changing ",
  titleHighlight: "Hiring Environment",

  centerImage: "/recruiters/recruiter-execution-changes-in-hiring-process.svg",
  centerText:
    "A recruiter’s hiring environment rarely stays constant.",

  flowData: [
    {
      text: "As execution signals change, coordination becomes harder to maintain.",
    },
    {
      text: "Uncertainty begins to build.",
    },

  ],

  leftCards: [
    {
      icon: "/recruiters/icons/multiple-positions-icon.svg",
      text: "Multiple positions",
      top: "6%",
      mobile_top: "5%",
      left: "3%",
      mobile_left: "3%"
    },
    {
      icon: "/recruiters/icons/multiple-panels-icon.svg",
      text: "Multiple panels",
      top: "40%",
      mobile_top: "35%",
      left: "8%",
      mobile_left: "3%"
    },
    {
      icon: "/recruiters/icons/multiple-schedules-icon.svg",
      text: "Multiple schedules",
      top: "75%",
      mobile_top: "65%",
      left: "13%",
      mobile_left: "3%"
    },
  ],

  rightCards: [
    {
      icon: "/recruiters/icons/interviews-move-icon.svg",
      text: "Interviews move",
      top: "6%",
      mobile_top: "5%",
      right: "3%",
      mobile_right: "3%"
    },
    {
      icon: "/recruiters/icons/availability-changes-icon.svg",
      text: "Availability changes",
      top: "40%",
      mobile_top: "35%",
      right: "8%",
      mobile_right: "3%"
    },
    {
      icon: "/recruiters/icons/priorities-shift-icon.svg",
      text: "Priorities shift",
      top: "75%",
      mobile_top: "65%",
      right: "13%",
      mobile_right: "3%"
    },
  ],
};

export const recruiterContinuityData = {
  eyebrow: "RECRUITER CONTINUITY",

  heading: "From Separate Interactions to",

  headingHighlight: "One Connected Recruiter Journey",

  breaksTitle: "When Continuity Breaks between Stages",

  alignmentTitle: "When Alignment Connects the Stages",

  stages: [
    {
      title: "Sourcing",
      icon: "/recruiters/icons/sourcing-icon.svg",
      iconWhite: "/recruiters/icons/hiring-white-icon.svg",
    },
    {
      title: "Scheduling",
      icon: "/recruiters/icons/scheduling-icon.svg",
      iconWhite: "/recruiters/icons/hiring-white-icon.svg",
    },
    {
      title: "Evaluation",
      icon: "/recruiters/icons/evaluation-icon.svg",
      iconWhite: "/recruiters/icons/hiring-white-icon.svg",
    },
    {
      title: "Closure",
      icon: "/recruiters/icons/closure-icon.svg",
      iconWhite: "/recruiters/icons/hiring-white-icon.svg",

    },
  ],

  connections: [
    {
      title: "Sourcing → Scheduling",
      description: "Coordination and  confirmation weaken.",
    },
    {
      title: "Scheduling → Evaluation",
      description: "Candidate participation and panel feedback weaken. ",
    },
    {
      title: "Evaluation → Closure",
      description: "Decision communication and commitment weaken.",
    },
  ],

  continuityActions: [
    "Coordinate",
    "Anticipate",
    "Evaluate",
    "Engage",
  ],

  continuityDescription:
    "Recruiter Alignment keeps each workflow connected to what follows.",

  continuityButton: "Alignment Preserve Recruiter Continuity",
};

export const bannerSectionData = {

  cards: [
    {
      text: "Did I clearly communicate the change to the panel?",
    },
    {
      text: "Do I need to follow up again to keep things on track? ",
    },
    { text: "Where is coordination breaking down across the process?" },
  ],
};

export const recruiterAlignmentSystemData = {
  eyebrow: "THE RECRUITER ALIGNMENT SYSTEM",

  headingFirst: "Four Capabilities. ",
  headingHighlight: "One Connected Flow.",

  intro:
    "Recruiter Alignment helps recruiters coordinate interviews, anticipate participation risk, move feedback toward decisions, and sustain candidate commitment as hiring conditions change.",

  tabs: ["Coordinate", "Anticipate", "Evaluate", "Engage"],

  views: {
    Coordinate: {
      label: "Coordinate",
      title: "Keep Every Interview on One Timeline.",
      icon: "/recruiters/icons/coordinate-icon.svg",
      description:
        "Keep schedules, candidate responses, panel availability, and changes connected across interviews.",

      answers: [
        "Are candidates and panels working from the same schedule?",
        "Which interviews need a response or schedule update?",
      ],

      see: [
        "Interview schedules",
        "Candidate responses",
        "Panel availability",
        "Schedule changes",
      ],

      act: [
        "Schedule centrally",
        "Track responses",
        "Update stakeholders",
      ],

      outcome:
        "More reliable interview coordination.",
      links: [
        {
          title: "Coordination Alignment",
          linkText: "Easy Easy Scheduler",
        },

      ]
    },

    Anticipate: {
      label: "Anticipate",
      title: "Participation Changes Before Attendance Does.",
      icon: "/recruiters/icons/anticipate-icon.svg",
      description:
        "Use response and reminder patterns to recognize attendance risk before an interview is disrupted.",

      answers: [
        "Which interviews may be at risk?",
        "Where is candidate participation weakening?",
      ],

      see: [
        "Response patterns",
        "Reminder engagement",
        "Reschedule behaviour",
        "Attendance risk",
      ],

      act: [
        "Prioritize follow-up",
        "Protect panel time",
        "Intervene earlier",
      ],

      outcome:
        "More reliable interview participation.",
      links: [
        {
          title: "Participation Alignment",
          linkText: "Easy Predictor",
        },
      ]
    },

    Evaluate: {
      label: "Evaluate",
      title: "Move Every Interview Toward an Outcome.",
      icon: "/recruiters/icons/evaluate-icon.svg",
      description:
        "Keep panel feedback, decision timing, and candidate communication connected after every interview.",

      answers: [
        "Has panel feedback been received?",
        "Has the candidate been informed on time?",
      ],

      see: [
        "Panel feedback status",
        "Evaluation progress",
        "Decision timing",
        "Candidate communication",
      ],

      act: [
        "Prompt panel feedback",
        "Structure feedback",
        "Communicate outcomes clearly",
      ],

      outcome:
        "Faster feedback and clearer candidate communication.",
      links: [
        {
          title: "Feedback Alignment",
          linkText: "Easy Evaluator",
        },
      ]
    },

    Engage: {
      label: "Engage",
      title: "Acceptance Is Not Arrival.",
      icon: "/recruiters/icons/engage-icon.svg",
      description:
        "Keep candidate engagement active from offer acceptance through joining.",

      answers: [
        "Are accepted candidates staying engaged?",
        "Which joining commitments need attention?",
      ],

      see: [
        "Post-offer participation",
        "Engagement activity",
        "Joining readiness",
        "Commitment strength",
      ],

      act: [
        "Maintain contact",
        "Strengthen engagement",
        "Reinforce commitment",
      ],

      outcome:
        "More reliable joining.",
      links: [
        {
          title: "Commitment Alignment",
          linkText: "Easy Facilitator",
        },

      ]
    },
  },

  cards: [
    {
      title: "Coordination Alignment",
      linkText: "Easy Scheduler",
      link: "/solutions/recruiter-alignment-system/manage-interview-scheduling"
    },
    {
      title: "Participation Alignment",
      linkText: "Easy Predictor",
      link: "/solutions/recruiter-alignment-system/predict-interview-no-shows"
    },
    {
      title: "Feedback Alignment",
      linkText: "Easy Evaluator",
      link: "/solutions/recruiter-alignment-system/collect-interview-feedback"
    },
    {
      title: "Commitment Alignment",
      linkText: "Easy Facilitator",
      link: "/solutions/recruiter-alignment-system/improve-offer-to-joining-conversion"
    },
  ],
};

export const recruiterImpactData = {
  eyebrow: "RECRUITER IMPACT",

  heading: {
    first: "See Earlier",
    second: "Act Sooner",
    third: "Protect what follows",
  },

  description:
    "Four connected capabilities help recruiters recognize changing execution signals and act before hiring flow breaks.",

  cards: [
    {
      title: "See Earlier",
      description:
        "Know which schedules, participation signals, feedback, and commitments require immediate attention.",
    },
    {
      title: "Act Sooner",
      description:
        "Coordinate, anticipate, evaluate, and engage before delays compound and disrupt the next stage.",
    },
    {
      title: "Protect What Follows",
      description:
        "Prevent no-shows, delayed feedback, and weakening commitment from disrupting hiring delivery.",
    },
  ],
};

export const insightComparisonData = [
  {
    id: 1,
    header: {
      title: "Interview Coordination",
      label: "Seam: Recruiter ↔ Candidate",
      description:
        "Interview coordination spans emails, calendars, and messages. Managing schedules across candidates and panels becomes fragmented.",
      icon: "/recruiters/icons/interview-coordination-icon.svg",
    },
    cards: [
      {
        title: "Recruiter Reality",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Coordination exists across hiring workflows, but remains fragmented
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Coordination restarts repeatedly",
                "Updates are repeated across stakeholders",
                "Preparation becomes fragmented",
                "Early momentum weakens",
                "Recruiters repeat scheduling across steps",
                "Interview readiness varies across panels",
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <img
                    src="/icons/question-round-icon.svg"
                    alt="question icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>


          </>
        ),
      },
      {
        title: "Recruiter Friction",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Fragmented coordination across workflows reduces execution clarity
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Invitations spread across channels",
                "Frequent reschedules and cancellations",
                "Candidates delay responses",
                "Panels miss schedule updates",
                "Communication threads stay disconnected",
                "Coordination effort increases with scale"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <img
                    src="/icons/info-round-icon.svg"
                    alt="info icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>

          </>
        ),
      },
      {
        title: "Connect EC Resolution",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Structured coordination across workflows restores execution clarity
            </p>


            <div className="space-y-sm mt-md">
              {[
                "All interviews visible by timeline",
                "Candidate responses tracked in one place",
                "Panels receive automatic updates",
                "Coordination becomes predictable",
                "Real-time updates keep stakeholders aligned",
                "Coordination effort reduces across stages"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-xs">
                  <img
                    src="/icons/tick-gradient-icon.svg"
                    alt="tick icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{item}</p>
                </div>
              ))}
            </div>


          </>
        ),
      },
    ],
  },

  {
    id: 2,
    header: {
      title: "Interview Transition",
      label: "Seam: Recruiter ↔ Candidate",
      description:
        "Candidate disengagement often appears only when interviews begin. Recruiters discover no-shows only after interview panels are already waiting.",
      icon: "/recruiters/icons/interview-transition-icon.svg",
    },
    cards: [
      {
        title: "Recruiter Reality",
        data: (
          <>

            <p className="mt-md text-xl font-medium">
              Interview confirmation exists, but commitment remains unclear
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Confirmation does not reflect commitment",
                "Engagement signals remain invisible",
                "Drop-offs go undetected early",
                "Issues surface at the interview stage",
                "Recruiters assume attendance without signals",
                "Disengagement appears only at failure"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <img
                    src="/icons/question-round-icon.svg"
                    alt="question icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>

          </>
        ),
      },
      {
        title: "Recruiter Friction",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Unclear commitment before interviews create execution breakdowns
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Candidates confirm but fail to attend",
                "Panels wait without clarity",
                "Schedules collapse on no-shows",
                "Interview reliability declines",
                "Hiring managers lose trust in scheduling",
                "Momentum resets after each no-show"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <div>
                    <img
                      src="/icons/question-round-icon.svg"
                      alt="question icon"
                      className="size-iconsize-sm p-[0.1%]"
                    />
                  </div>
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>
          </>
        ),
      },
      {
        title: "Connect EC Resolution",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Early commitment visibility prevents interview execution breakdowns
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Engagement signals become visible early",
                "Drop-off risk becomes detectable",
                "Recruiters prevent no-shows",
                "Panel time stays protected",
                "Participation signals show pre-interview intent",
                "Recruiters act before disruption occurs"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-xs">
                  <img
                    src="/icons/tick-gradient-icon.svg"
                    alt="tick icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{item}</p>
                </div>
              ))}
            </div>
          </>
        ),
      },
    ],
  },

  {
    id: 3,
    header: {
      title: "Interview Evaluation",
      label: "Seam: Recruiter ↔ Candidate | Recruiter ↔ Employer",
      description:
        "Hiring momentum depends on timely feedback. But when employer direction lacks visibility into execution, feedback momentum weakens.",
      icon: "/recruiters/icons/interview-evaluation-icon.svg",
    },
    cards: [
      {
        title: "Recruiter Reality",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Feedback exists across stages, but remains slow and fragmented
            </p>
            <div className="space-y-sm mt-md">
              {[
                "Feedback communication becomes heavy",
                "Repetitive outreach across channels",
                "Response cycles slow down",
                "Momentum drops between stages",
                "Recruiters spend time chasing panel inputs",
                "Feedback delays reduce decision clarity"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <div>
                    <img
                      src="/icons/question-round-icon.svg"
                      alt="question icon"
                      className="size-iconsize-sm p-[0.1%]"
                    />
                  </div>
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>

          </>
        ),
      },
      {
        title: "Recruiter Friction",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Fragmented feedback cycles delay decisions and increase effort
            </p>

            <div className="space-y-sm mt-md">
              {["Feedback is delayed or incomplete.", "Repeated follow-ups with panels.",
                "Feedback messages recreated repeatedly", "Manual updates increase workload",
                "Feedback cycles remain inconsistent",
                "Communication effort increases across stages"].map((point, index) => (
                  <div key={index} className="flex items-start gap-xs">
                    <div>
                      <img
                        src="/icons/question-round-icon.svg"
                        alt="question icon"
                        className="size-iconsize-sm p-[0.1%]"
                      />
                    </div>
                    <p className="text-xl font-medium">{point}</p>
                  </div>
                ))}
            </div>

          </>
        ),
      },
      {
        title: "Connect EC Resolution",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Structured feedback workflows restore speed and decision clarity
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Structured evaluation workflows",
                "Faster panel feedback through prompts",
                "Standardized feedback templates",
                "Momentum continues across stages",
                "Feedback visibility improves across teams",
                "Communication effort reduces with structure"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-xs">
                  <img
                    src="/icons/tick-gradient-icon.svg"
                    alt="tick icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{item}</p>
                </div>
              ))}
            </div>
          </>
        ),
      },
    ],
  },

  {
    id: 4,
    header: {
      title: "Offer Transition",
      label: "Seam: Recruiter ↔ Candidate",
      description:
        "The final stage carries the highest uncertainty. Candidate accept offers. But between acceptance and joining, engagement signals fade.",
      icon: "/recruiters/icons/offer-communication-icon.svg",
    },
    cards: [
      {
        title: "Recruiter Reality",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Offer acceptance exists, but commitment remains uncertain over time
            </p>
            <div className="space-y-sm mt-md">
              {[
                "Silence emerges between acceptance and joining",
                "Commitment weakens over time",
                "Recruiters operate under uncertainty",
                "Offer stability remains unclear",
                "Engagement declines without visibility",
                "Recruiters cannot assess commitment early"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <div>
                    <img
                      src="/icons/question-round-icon.svg"
                      alt="question icon"
                      className="size-iconsize-sm p-[0.1%]"
                    />
                  </div>
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>


          </>
        ),
      },
      {
        title: "Recruiter Friction",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Limited commitment visibility creates post-offer instability and hiring risk
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Candidates compare competing offers",
                "Communication slows after acceptance",
                "Commitment visibility is limited",
                "Dropouts reset the pipeline",
                "Post-offer risk remains hidden",
                "Hiring plans destabilize at final stage"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-xs">
                  <div>
                    <img
                      src="/icons/question-round-icon.svg"
                      alt="question icon"
                      className="size-iconsize-sm p-[0.1%]"
                    />
                  </div>
                  <p className="text-xl font-medium">{point}</p>
                </div>
              ))}
            </div>
          </>
        ),
      },
      {
        title: "Connect EC Resolution",
        data: (
          <>
            <p className="mt-md text-xl font-medium">
              Continuous visibility stabilizes commitment and joining outcomes
            </p>

            <div className="space-y-sm mt-md">
              {[
                "Offer stage remains visible",
                "Engagement continues until joining",
                "Commitment signals are tracked",
                "Early risk becomes visible",
                "Recruiters monitor engagement continuously",
                "Commitment is reinforced before dropout",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-xs">
                  <img
                    src="/icons/tick-gradient-icon.svg"
                    alt="tick icon"
                    className="size-iconsize-sm p-[0.1%]"
                  />
                  <p className="text-xl font-medium">{item}</p>
                </div>
              ))}
            </div>
          </>
        ),
      },
    ],
  },
];

export const workflowAlignmentSectionData = {
  title: "The Recruiter Alignment System",
  subtitle: "Recruiters move through key execution moments:",
  footerText: "Each moment generates signals that shape hiring outcomes.",


  steps: [
    { id: 1, text: "Coordinating interview schedules" },
    { id: 2, text: "Managing interview transitions." },
    { id: 3, text: "Gathering meaningful, actionable feedback." },
    { id: 4, text: "Converting accepted offers into reliable hires." },
  ],

  leftPanel: {
    title:
      "Connect EC brings these moments together into a single, aligned system.",
    subtitle: "From Coordination to Alignment Signals",
    signals: [
      "interview transition Signals",
      "interview evaluation Signals",
      "offer transition Signals",
    ],
    description:
      "A unified behavioral system that helps recruiters manage hiring execution with clarity.",
  },

  rightPanel: {
    title:
      "When coordination, transitions, evaluations, and offers remain aligned:",
    subtitle: "Alignment Drives Execution Control",
    signals: [
      "Interview momentum remains stable",
      "Intervene before execution failure",
      "Offers convert into committed hires",
    ],
    description:
      "Every interaction generates Alignment Signals, enabling timely intervention and strengthening clarity across the hiring journey.",
  },
};

export const outcomeHighlightData = {
  title: "Execution ",
  titleHighlight: "Creates Momentum",
  subtitle:
    "Execution Moves Hiring Forward. Alignment Keeps Every Transition Connected.",
  description_top: "When recruiters can see what changed and act on what follows:",

  points: [
    "Interviews remain coordinated.",
    "Participation becomes more reliable.",
    "Feedback moves toward timely outcomes.",
    "Candidate commitment remains visible through joining."
  ],
  description: "Hiring delivery moves from aspiration to achievement.",
  footerText: "This is",
  footerHighlight: "Seamless Yield",
  footerSuffix: "for recruiters.",
  bottomTitle: "EASY -",
  bottomHighlight: "Everyone Achieves Seamless Yield.",
  image: {
    src: "/clear-hiring-signal-and-aligned-outcomes.svg",
    alt: "Clear hiring signal enabling aligned outcomes across candidates, recruiters, and employers",
    width: 520,
    height: 420,
  },
};

export const recruiterFaqs = [
  {
    question: "How does Connect EC help me as a recruiter?",
    points: [
      "Simplifies interview coordination",
      "Tracks candidate engagement signals",
      "Improves offer-stage follow-through",
      "Reduces drop-offs and no-shows",
    ],
  },
  {
    question: "How is this different from my current ATS?",
    points: [
      "ATS tracks applications and activity",
      "Connect EC tracks engagement and intent",
      "Identifies where candidates disengage",
      "Focuses on the interview and offer stages",
    ],
  },
  {
    question: "How do I get started?",
    points: [
      "Join your organization",
      "Log in to the platform",
      "Start managing roles and interviews",
      "Begin tracking candidate signals",
    ],
  },
  {
    question: "Do recruiters need to pay separately?",
    points: [
      "No separate payment required",
      "Included in employer plan",
      "Available from the free tier",
      "No individual subscription needed",
    ],
  },
  {
    question: "Can I use Connect EC with external candidates?",
    points: [
      "Add candidates from any source",
      "Continue interview scheduling within the system",
      "Track engagement and progress centrally",
      "No dependency on platform-only applicants",
    ],
  },
];