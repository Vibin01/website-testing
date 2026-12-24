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
        <section className="w-full border-b border-[#DEEDFF] bg-[radial-gradient(circle_at_88%_16%,rgba(6,104,225,0.08)_0%,transparent_44%),linear-gradient(180deg,#FFFFFF_0%,#F2F8FF_100%)] py-[clamp(44px,calc(84/1920*100vw),84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-start gap-[clamp(24px,calc(56/1920*100vw),56px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[1.06fr_0.94fr]">
              <Reveal immediate y={14}>
                <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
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

                <div className="mt-[clamp(20px,calc(28/1920*100vw),28px)]">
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

              {/* Right Showcase Card: Home Clean White Container */}
              <Reveal immediate delay={0.12} y={14} className="min-w-0">
                <aside
                  aria-label="The relationship between awareness, decision and action"
                  className="rounded-lg border border-[#B2D0F6] bg-white p-[clamp(20px,calc(32/1920*100vw),32px)] text-[#1B1C17] shadow-web-medium"
                >
                  <span className="block text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                    The idea behind the insights
                  </span>
                  <h3 className="exo-2 mt-2 text-h3 font-extrabold leading-tight text-[#1B1C17]">
                    Progress Depends on How
                    <br />
                    We Adapt to Change.
                  </h3>

                  <div className="mt-6 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
                    {[
                      { num: "01", label: "Understand" },
                      { num: "02", label: "Decide" },
                      { num: "03", label: "Act" },
                    ].map((node, i) => (
                      <div key={node.num} className="contents">
                        <div className="rounded-md border-[0.5px] border-[#DEEDFF] bg-[#F2F8FF] px-2.5 py-3 text-center text-[#1B1C17]">
                          <strong className="block text-h5 font-extrabold text-[#0668E1]">
                            {node.num}
                          </strong>
                          <span className="mt-0.5 block text-base font-bold text-[#1B1C17]">
                            {node.label}
                          </span>
                        </div>
                        {i < 2 && (
                          <span
                            aria-hidden="true"
                            className="text-h5 font-bold text-[#0668E1]"
                          >
                            ›
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-[#DEEDFF] pt-4 text-lg font-medium leading-relaxed text-[#727272]">
                    When conditions change, alignment helps keep the next action
                    connected.
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 2: Beyond Best Practices Intro */}
        <section className="w-full bg-white py-[clamp(64px,calc(120/1920*100vw),120px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="grid grid-cols-1 items-center gap-[clamp(32px,calc(120/1920*100vw),120px)] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:grid-cols-[0.95fr_1.05fr]">
              <Reveal>
                <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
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
        <section className="w-full bg-white py-[clamp(40px,calc(84/1920*100vw),84px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <Reveal className="max-w-[780px]">
                <p className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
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

              <div className="mt-[clamp(22px,calc(32/1920*100vw),32px)] grid grid-cols-1 gap-md lg:grid-cols-3">
                {ACTOR_CARDS.map((card, i) => (
                  <Reveal key={card.eyebrow} delay={i * 0.08} className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white p-[clamp(20px,calc(28/1920*100vw),28px)] shadow-web-mini">
                      <span className="text-lg font-bold uppercase tracking-widest text-[#0668E1]">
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
        <section className="w-full border-t border-white/20 bg-[#0668E1] py-[clamp(44px,calc(84/1920*100vw),84px)] text-center text-white">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <Reveal className="mx-auto max-w-[840px] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
              <p className="mb-md inline-block rounded-full border border-white/30 bg-white/15 px-md py-1 text-xl font-bold uppercase tracking-widest text-white">
                Connect EC® · The Hiring Alignment System™
              </p>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-white">
                Insight Makes the Gap Visible.
                <span className="block text-white">
                  Alignment Connects What Follows.
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-[640px] text-base font-medium leading-relaxed text-white">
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
