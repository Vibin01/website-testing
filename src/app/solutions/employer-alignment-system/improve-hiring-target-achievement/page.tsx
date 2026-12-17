import React from "react";
import OutcomeHighlightSection from "@/components/common/OutcomeHighlightSection";
import SolutionBannerSection from "../../SolutionBannerSection";
import CalibratorHeroSection from "./CalibratorHeroSection";
import { FeedbackChallenge } from "../../FeedbackChallenge";
import FeedbackAlignment from "../../FeedbackAlignment";
import FeedbackFlow from "../../FeedbackFlow";
import ImpactSection from "@/components/common/ImpactSection";
import EasyCalibrator from "./easyCalibrator";
import { easyCalibrator } from "@/data/EmployerSolutionPageData";

export const metadata = {
  title: "Improve Hiring Targets with Data-Driven Adjustments | Connect EC",
  description:
    "Achieve hiring targets faster with data-driven calibration and hiring optimization tools from Connect EC.",
};

const page = () => {
  return (
    <section className="relative overflow-x-hidden">
      <div className="pt-[clamp(20px,6vw,48px)] md:pt-0">
        <div className="relative">
          <section className="relative mt-[5%] md:mt-0 flex items-center justify-center py-[clamp(24px,6vw,48px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
            {/* Background */}
            <div
              className="
                absolute
                inset-x-0
                top-[90%]
                md:top-[80%]
                bottom-0
                bg-[#F2F8FF]
                rounded-t-[50%]
              "
            />
            <div className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
              <CalibratorHeroSection
                title={easyCalibrator.title}
                description={easyCalibrator.description}
                subTitle={easyCalibrator.subTitle}
              />
            </div>
          </section>
        </div>
        <div className="w-full bg-[#F2F8FF]">
          <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[10%] md:py-[5%] bg-transparent">
            <div className="px-[5%] md:px-[7%]">
              <FeedbackChallenge data={easyCalibrator.feedbackChallengeData} />
            </div>
          </section>
        </div>
      </div>

      <div className="w-full py-[5%] md:py-0 bg-[#F2F8FF]">
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <FeedbackAlignment data={easyCalibrator.feedbackAlignmentData} />
            <section className="relative py-[3%]">
              <SolutionBannerSection data={easyCalibrator.bannerData} />
            </section>
          </div>
        </section>
      </div>

      <div className="w-full py-[5%] md:py-0 bg-[#F2F8FF]">
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <FeedbackFlow data={easyCalibrator.feedbackFlowData} />
          </div>
        </section>
      </div>

      <div className="w-full">
        <section className="relative">
          <ImpactSection data={easyCalibrator.impactData} />
        </section>
      </div>

      {/* <div
        id="easy-calibrator"
        className="py-[5%] md:py-0 scroll-mt-[80px] lg:scroll-mt-[110px]"
      >
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <EasyCalibrator />
          </div>
        </section>
      </div> */}

      <div className="w-full py-[5%] md:py-0">
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <OutcomeHighlightSection data={easyCalibrator.outcomeHighlightData} />
          </div>
        </section>
      </div>
    </section>
  );
};

export default page;
