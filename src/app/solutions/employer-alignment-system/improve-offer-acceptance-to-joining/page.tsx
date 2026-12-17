import React from "react";
import OutcomeHighlightSection from "@/components/common/OutcomeHighlightSection";
import SolutionBannerSection from "../../SolutionBannerSection";
import { HeroSection } from "../../HeroSection";
import { FeedbackChallenge } from "../../FeedbackChallenge";
import FeedbackAlignment from "../../FeedbackAlignment";
import FeedbackFlow from "../../FeedbackFlow";
import ImpactSection from "@/components/common/ImpactSection";
import { easyFacilitator } from "@/data/EmployerSolutionPageData";

export const metadata = {
  title: "Improve Offer Acceptance to Joining and Reduce Dropouts | Connect EC",
  description:
    "Increase offer acceptance-to-joining rates and reduce hiring dropouts using Connect EC.",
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
              <HeroSection
                title={easyFacilitator.title}
                description={easyFacilitator.description}
                subTitle={easyFacilitator.subTitle}
              />
            </div>
          </section>
        </div>
        <div className="w-full bg-[#F2F8FF]">
          <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[10%] md:py-[5%] bg-transparent">
            <div className="px-[5%] md:px-[7%]">
              <FeedbackChallenge data={easyFacilitator.feedbackChallengeData} />
            </div>
          </section>
        </div>
      </div>

      <div className="w-full py-[5%] md:py-0 bg-[#F2F8FF]">
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <FeedbackAlignment data={easyFacilitator.feedbackAlignmentData} />
            <section className="relative py-[3%]">
              <SolutionBannerSection data={easyFacilitator.bannerData} />
            </section>
          </div>
        </section>
      </div>

      <div className="w-full py-[5%] md:py-0 bg-[#F2F8FF]">
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <FeedbackFlow data={easyFacilitator.feedbackFlowData} />
          </div>
        </section>
      </div>

      <div className="w-full">
        <section className="relative">
          <ImpactSection data={easyFacilitator.impactData} />
        </section>
      </div>

      <div className="w-full py-[5%] md:py-0">
        <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
          <div className="px-[5%]">
            <OutcomeHighlightSection data={easyFacilitator.outcomeHighlightData} />
          </div>
        </section>
      </div>
    </section>
  );
};

export default page;
