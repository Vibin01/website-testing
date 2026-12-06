import dynamic from "next/dynamic";
import { HeroSection } from "./HeroSection";
import ActorCards from "./ActrosCard";

const HiringContinuity = dynamic(() => import("./HiringContinuity"));
const AlignmentSection = dynamic(() => import("./AlignmentSection"));
const AlignmentEngine = dynamic(() => import("./AlignmentEngine"));
const AlignmentActors = dynamic(() => import("./AlignmentActors"));
const AspirationAchievement = dynamic(() => import("./AspirationAchievement"));
const ConnectEcVideo = dynamic(() => import("./ConnectEcVideo"));
const HiringAlignmentCTA = dynamic(() => import("./HiringAlignmentCTA"));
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
          <div className="relative px-[5%]">
            <HeroSection />

            <ActorCards />
          </div>

        </div>

        <div className="px-[5%] pt-[5%] md:pt-0 bg-[#F2F8FF]">
          <div className="mt-[5%]- md:mt-0 md:py-[5%]">
            <HiringContinuity />
          </div>

          <div className="mt-[5%] pb-[5%] md:mt-0">
            <AlignmentSection />
          </div>
        </div>

        <div className=" bg-[#0668E1]">
          <AlignmentEngine />
        </div>

        <div className="px-[5%]">
          <div className="mt-[5%] md:mt-0 py-[5%]">
            <AlignmentActors />
          </div>
        </div>

        <div className="px-[4%] md:px-[5%] bg-[#F2F8FF]">
          <div className="mt-[5%] md:mt-0">
            <AspirationAchievement />
          </div>

          <div className="mt-[5%] md:mt-0 pt-[5%] ">
            <ConnectEcVideo />
          </div>

          <div className="mt-[5%] md:mt-0 py-[5%]">
            <HiringAlignmentCTA />
          </div>
        </div>

      </main>
    </>
  );
};
