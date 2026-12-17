import dynamic from "next/dynamic";
import { HeroSection } from "./HeroSection";
import ActorCards from "./ActrosCard";
import ContinuityTriadSectionClone from "./clone/ContinuityTriadSectionClone";
import ContinuityTriadSectionClone2 from "./clone/ContinuityTriadSectionClone2";

const HiringContinuity = dynamic(() => import("./HiringContinuity"));
const AlignmentSection = dynamic(() => import("./AlignmentSection"));
const AlignmentEngine = dynamic(() => import("./AlignmentEngine"));
const AlignmentActors = dynamic(() => import("./AlignmentActors"));
const AspirationAchievement = dynamic(() => import("./AspirationAchievement"));
const ConnectEcVideo = dynamic(() => import("./ConnectEcVideo"));
const HiringAlignmentCTA = dynamic(() => import("./HiringAlignmentCTA"));
const HeroPortalHighlightSection = dynamic(
  () => import("./HeroPortalHighlightSection")
);
const ContinuityTriadSection = dynamic(
  () => import("./ContinuityTriadSection")
);
export const HomePage = () => {
  return (
    <>
      <main className="bg-white">

        {/* =====================================================
      HERO + ACTOR CARDS
  ====================================================== */}
        <div className="relative overflow-x-hidden">

          {/* Background */}
          <div
            className="
        absolute
        inset-x-0
        top-[80%]
        bottom-0
        bg-[#F2F8FF]
        rounded-t-[30%]
      "
          />

          {/* Content */}
          <div className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <HeroSection />

              <ActorCards />
            </div>
          </div>

        </div>

        <div className="w-full bg-[#F2F8FF]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)] pt-[clamp(16px,5vw,40px)] md:pt-0">
              <div className="md:py-[5%]">
                <HiringContinuity />
              </div>

              <div className="mt-[clamp(20px,5vw,48px)] pb-[clamp(20px,5vw,48px)] md:mt-0">
                <AlignmentSection />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#0668E1]">
          <AlignmentEngine />
        </div>

        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="px-[clamp(16px,5vw,64px)]">
            <div className="mt-[clamp(20px,5vw,48px)] md:mt-0 py-[clamp(20px,5vw,48px)]">
              <AlignmentActors />
            </div>
          </div>
        </div>

        <div className="w-full bg-[#F2F8FF]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <div className="mt-[clamp(20px,5vw,48px)] md:mt-0">
                <AspirationAchievement />
              </div>

              <div className="mt-[clamp(20px,5vw,48px)] md:mt-0 pt-[clamp(20px,5vw,48px)]">
                <ConnectEcVideo />
              </div>

              <div className="mt-[clamp(20px,5vw,48px)] md:mt-0 py-[clamp(20px,5vw,48px)]">
                <HiringAlignmentCTA />
              </div>
            </div>
          </div>
        </div>

        {/* <HeroPortalHighlightSection /> */}
        <ContinuityTriadSection />
        <ContinuityTriadSectionClone />
        <ContinuityTriadSectionClone2 />


      </main>
    </>
  );
};
