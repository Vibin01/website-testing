import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllBlogs } from "@/blog_contents";
import { HomeMotionConfig, Reveal } from "@/app/home/MotionReveal";
import { GradientButton } from "@/components/common/Button/GradientButton";
import { BlogSection } from "./BlogSection";

const INTRO_PILLS = ["Understanding", "Continuity", "Adaptation"];

const ACTOR_CARDS = [
  {
    eyebrow: "FOR EMPLOYERS",
    title: "Hiring Strategy, Aligned.",
    copy: "See how targets, evaluations and hiring decisions can stay connected as business requirements evolve.",
    cta: "Explore Employer Alignment",
    href: "/employer-alignment-system",
  },
  {
    eyebrow: "FOR RECRUITERS",
    title: "Talent Acquisition, Aligned.",
    copy: "Explore how scheduling, participation, feedback and candidate engagement connect across the hiring flow.",
    cta: "Explore Recruiter Alignment",
    href: "/recruiter-alignment-system",
  },
  {
    eyebrow: "FOR CANDIDATES",
    title: "Career Progress, Aligned.",
    copy: "Understand how interviews, employer insights, feedback and offer decisions influence career progress.",
    cta: "Explore Candidate Alignment",
    href: "/candidate-alignment-system",
  },
];

export const ResourcesPage = () => {
  const blogs = getAllBlogs();

  return (
    <HomeMotionConfig>
      <main id="main" className="overflow-x-clip bg-white text-[#1B1C17]">
        {/* Section 1: Hero */}
        <section className="w-full border-b border-[#DEEDFF] bg-[radial-gradient(circle_at_88%_16%,rgba(6,104,225,0.08)_0%,transparent_44%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_100%)] py-[clamp(44px,6.5vw,84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-[clamp(24px,4.5vw,56px)] px-[clamp(16px,5vw,64px)] lg:grid-cols-[1.06fr_0.94fr]">
              <Reveal immediate y={14}>
                <p className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
                  Connect EC® · Insights &amp; Resources
                </p>
                <h1 className="text-h1 font-extrabold leading-[1.06] tracking-tight text-[#1B1C17]">
                  Understand the Gap.
                  <span className="block text-[#0668E1]">
                    Connect What Follows.
                  </span>
                </h1>
                <p className="mt-4 max-w-[580px] text-base font-medium leading-relaxed text-[#525252]">
                  Explore why good intentions, familiar practices and
                  established decisions do not always lead to the expected
                  outcome—and what alignment means when circumstances change.
                </p>

                <div className="mt-[clamp(20px,3vw,28px)]">
                  <GradientButton
                    text="Explore Insights"
                    link="#articles"
                    className="w-full sm:w-fit"
                  />
                </div>

                <p className="mt-3 text-xl font-medium text-[#727272]">
                  Perspectives for candidates, recruiters and employers.
                </p>
              </Reveal>

              {/* Right Showcase Card: Home Cobalt Radial */}
              <Reveal immediate delay={0.12} y={14} className="min-w-0">
                <aside
                  aria-label="The relationship between awareness, decision and action"
                  style={{
                    background:
                      "radial-gradient(49% 52.4% at 50% 41.04%, #0074FF 0%, #000689 100%)",
                  }}
                  className="rounded-lg border border-[#0046C7]/35 p-[clamp(20px,3vw,32px)] text-white shadow-web-medium"
                >
                  <span className="block text-sm font-bold uppercase tracking-widest text-[#00FFC8]">
                    The idea behind the insights
                  </span>
                  <h2 className="exo-2 mt-2 text-h3 font-extrabold leading-tight text-white">
                    Progress Depends on How
                    <br />
                    We Adapt to Change.
                  </h2>

                  <div className="mt-6 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
                    {[
                      { num: "01", label: "Understand" },
                      { num: "02", label: "Decide" },
                      { num: "03", label: "Act" },
                    ].map((node, i) => (
                      <div key={node.num} className="contents">
                        <div className="rounded-md border border-[#DEEDFF] bg-white px-2.5 py-3 text-center text-[#1B1C17] shadow-web-mini">
                          <strong className="block text-sm font-extrabold text-[#0668E1]">
                            {node.num}
                          </strong>
                          <span className="mt-0.5 block text-lg font-bold text-[#1B1C17]">
                            {node.label}
                          </span>
                        </div>
                        {i < 2 && (
                          <span
                            aria-hidden="true"
                            className="text-xl font-bold text-[#00FFC8]"
                          >
                            ›
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-white/25 pt-4 text-lg font-medium leading-relaxed text-[#DEEDFF]">
                    When conditions change, alignment helps keep the next action
                    connected.
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 2: Beyond Best Practices Intro */}
        <section className="w-full bg-white py-[clamp(40px,6vw,76px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-lg px-[clamp(16px,5vw,64px)] lg:grid-cols-[0.95fr_1.05fr]">
              <Reveal>
                <p className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
                  Beyond best practices
                </p>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  Questions that reveal what routine advice can miss.
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="text-base font-medium leading-relaxed text-[#525252]">
                  An interview reminder is delivered, but the response never
                  arrives. Motivation is strong, yet follow-through stops. A
                  reliable process continues even after its conditions change.
                  Our articles look beyond the visible result to examine the
                  connection between understanding, decisions and action.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {INTRO_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-4 py-1.5 text-lg font-bold text-[#0668E1]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Resource Library */}
        <BlogSection blogs={blogs} />

        {/* Section 4: A Perspective for Every Actor */}
        <section className="w-full bg-white py-[clamp(40px,6.5vw,84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <Reveal className="max-w-[780px]">
                <p className="mb-md inline-block rounded-full border border-[#B2D0F6] bg-[#EEF6FF] px-md py-1 text-xl font-bold uppercase tracking-widest text-[#0668E1]">
                  A Perspective for Every Actor
                </p>
                <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                  One Hiring Journey. Different Points of View.
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#525252]">
                  Explore how Connect EC applies alignment to the decisions and
                  actions of each participant in hiring.
                </p>
              </Reveal>

              <div className="mt-[clamp(22px,3.5vw,32px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {ACTOR_CARDS.map((card, i) => (
                  <Reveal key={card.eyebrow} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-[#F2F8FF] p-[clamp(20px,2.8vw,28px)] shadow-web-mini">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#3D94FF_0%,#0668E1_50%,#004BA6_100%)]"
                      />
                      <span className="text-sm font-bold uppercase tracking-widest text-[#0668E1]">
                        {card.eyebrow}
                      </span>
                      <h3 className="exo-2 mt-2 text-h4 font-extrabold text-[#1B1C17]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 mb-5 text-xl font-medium leading-relaxed text-[#525252]">
                        {card.copy}
                      </p>
                      <Link
                        href={card.href}
                        className="mt-auto inline-flex items-center gap-1.5 text-lg font-bold text-[#0668E1] hover:underline"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Home Primary Blue Closing CTA Banner */}
        <section className="w-full border-t border-white/20 bg-[linear-gradient(190.87deg,#0075FF_15.37%,#004BA6_84.69%)] py-[clamp(44px,6.5vw,84px)] text-center text-white">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <Reveal className="mx-auto max-w-[840px] px-[clamp(16px,5vw,64px)]">
              <p className="mb-md inline-block rounded-full border border-white/30 bg-white/15 px-md py-1 text-xl font-bold uppercase tracking-widest text-white">
                Connect EC® · The Hiring Alignment System™
              </p>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-white">
                Insight Makes the Gap Visible.
                <span className="block text-[#DEEDFF]">
                  Alignment Connects What Follows.
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-[640px] text-base font-medium leading-relaxed text-[#EEF6FF]">
                See how Connect EC helps candidates, recruiters and employers
                recognise changing conditions and respond with greater clarity.
              </p>
              <div className="mt-7 flex justify-center">
                <GradientButton
                  text="Explore Connect EC"
                  link="/"
                  variant="white"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </HomeMotionConfig>
  );
};
