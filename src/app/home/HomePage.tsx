import dynamic from "next/dynamic";
import HeroPortalHighlightSection from "./HeroPortalHighlightSection";
import ContinuityTriadSection from "./ContinuityTriadSection";
import { HomeMotionConfig, Reveal } from "./MotionReveal";
import ContinuityTriadSectionClone from "@/public/html-page/ContinuityTriadSection";

const AlignmentInPracticeSection = dynamic(
  () => import("./AlignmentInPracticeSection")
);
const AlignmentEngineShowcase = dynamic(
  () => import("./AlignmentEngineShowcase")
);
const ConnectEcVideo = dynamic(() => import("./ConnectEcVideo"));
const RoleSolutionsSection = dynamic(() => import("./RoleSolutionsSection"));
const AspirationClosingSection = dynamic(
  () => import("./AspirationClosingSection")
);

export const HomePage = () => {
  return (
    <HomeMotionConfig>
      <main className="overflow-x-clip bg-white">
        {/* Section 1: Hero & Actor Portals */}
        <HeroPortalHighlightSection />

        {/* Section 2: How Alignment Preserves Continuity + Interactive Triad */}
        <ContinuityTriadSection />
        <ContinuityTriadSectionClone />


        {/* Section 3: Alignment in Practice */}
        <AlignmentInPracticeSection />

        {/* Section 4: The Alignment Engine */}
        <AlignmentEngineShowcase />

        {/* Section 5: Connect EC in Action (Existing Video Section) */}
        <div className="w-full bg-white py-[clamp(36px,6vw,76px)]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <Reveal>
                <ConnectEcVideo />
              </Reveal>
            </div>
          </div>
        </div>

        {/* Section 6: Role Solutions (Candidate, Recruiter, Employer) */}
        <RoleSolutionsSection />

        {/* Section 7: From Aspiration to Achievement */}
        <AspirationClosingSection />
      </main>
    </HomeMotionConfig>
  );
};
