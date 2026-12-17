import HeroTextContainerSection from "@/components/common/HeroTextContainerSection";
import {
  employerAlignmentSystemData,
  employerContinuityData,
  employerFaqs,
  employerImpactData,
  HeroData,
  outcomeHighlightData,
  signalFlowData,
} from "@/data/EmployerPageData";
import SignalFlowSection from "@/components/common/SignalFlowSection";
import ImpactSection from "@/components/common/ImpactSection";
import OutcomeHighlightSection from "@/components/common/OutcomeHighlightSection";
import FAQSection from "@/components/common/FAQSection";
import ContinuityBreaksSection from "../../components/common/ContinuityBreaksSection";
import AlignmentSystemSection from "@/components/common/AlignmentSystemSection";


export const EmployerPage = () => {
  return (
    <>
      <section className="relative overflow-x-hidden ">
        <section className="relative flex items-center justify-center bg-transparent">

          {/* Background */}
          <div
            className="
        absolute
        inset-x-0
top-[90%]
        md:top-[90%]
        bottom-0
        pointer-events-none
        bg-[#F2F8FF]
        rounded-t-[50%]
      "
          />
          <div className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="mt-[clamp(16px,4vw,32px)] pt-[clamp(36px,6vw,72px)] pb-[clamp(56px,11vw,112px)] px-[clamp(16px,5vw,64px)]">
              <HeroTextContainerSection data={HeroData} />
            </div>
          </div>
        </section>
        <div className="w-full bg-[#F2F8FF]">
          <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] pb-[5%] bg-transparent">
            <div className="px-[clamp(16px,5vw,64px)] md:px-[7%]">
              <SignalFlowSection data={signalFlowData} />
            </div>
          </section>
        </div>
        <div className="w-full bg-[#F2F8FF]">
          <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] pb-[5%] bg-transparent">
            <div className="px-[clamp(16px,5vw,64px)] md:px-[7%]">
              <ContinuityBreaksSection data={employerContinuityData} />
            </div>
          </section>
        </div>

        <div className="w-full bg-[#F2F8FF]">
          <section className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] py-[5%]">
            <div className="px-[clamp(16px,5vw,64px)]">
              <AlignmentSystemSection data={employerAlignmentSystemData} />
            </div>
          </section>
        </div>
        <div className="w-full">
          <section className="relative">
            <ImpactSection data={employerImpactData} />
          </section>
        </div>
        <div className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] mt-[5%] md:mt-0 py-[5%]">
          <div className="px-[clamp(16px,5vw,64px)]">
            <OutcomeHighlightSection data={outcomeHighlightData} />
          </div>
        </div>
        <div className="flex justify-center items-center">
          <div className="w-full border-t-2 border-[#0668E1]" />
        </div>
        <div className="relative mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px] mt-[5%] md:mt-0 py-[5%]">
          <div className="px-[clamp(16px,5vw,64px)]">
            <FAQSection data={employerFaqs} />
          </div>
        </div>
      </section>
    </>
  );
};
