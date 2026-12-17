import React from "react";
import BuiltByPrimethicSection from "./BuiltByPrimethicSection";
import SystemsRespondWhenPeopleChangeSection from "./SystemsRespondWhenPeopleChangeSection";
import ChangeIsInevitableSection from "./ChangeIsInevitableSection";
import WhyConnectECExistsSection from "./WhyConnectECExistsSection";
import OneHiringSystemSection from "./OneHiringSystemSection";
import UnseenMovementSection from "./UnseenMovementSection";
import AboutUsHeroSection from "./AboutUsHeroSection";
import OutcomeHappensLastSection from "./OutcomeHappensLastSection";

export const metadata = {
  title: "Bringing Clarity and Predictability to Hiring | Connect EC",
  description:
    "Connecting candidates, recruiters, and employers brings clarity, continuity, and predictability to the hiring journey. Restore hiring alignment with Connect EC.",
};

const Page = () => {
  return (
    <>
      <section className="relative overflow-x-hidden">
        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="py-[clamp(40px,8vw,96px)] md:py-[9%] px-[clamp(16px,5vw,64px)]">
            <AboutUsHeroSection />
          </div>
        </div>
        <div className="w-full bg-[#F2F8FF]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="py-[clamp(16px,4vw,32px)] md:py-0">
              <section className="relative py-[clamp(16px,4vw,40px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
                <UnseenMovementSection />
              </section>
            </div>
            <div className="py-[clamp(16px,4vw,32px)] md:py-0">
              <section className="relative py-[clamp(16px,4vw,40px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
                <OutcomeHappensLastSection />
              </section>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
          <div className="py-[clamp(16px,4vw,32px)] md:py-0">
            <section className="relative py-[clamp(16px,4vw,40px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
              <ChangeIsInevitableSection />
            </section>
          </div>

          <div className="py-[clamp(16px,4vw,32px)] md:py-0">
            <section className="relative py-[clamp(16px,4vw,40px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
              <WhyConnectECExistsSection />
            </section>
          </div>

          <div className="py-[clamp(16px,4vw,32px)] md:py-0">
            <section className="relative py-[clamp(16px,4vw,40px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
              <OneHiringSystemSection />
            </section>
          </div>
        </div>

        <div className="pt-[clamp(16px,4vw,32px)] md:pt-0">
          <BuiltByPrimethicSection />
        </div>

        <div className="w-full bg-[#F2F8FF]">
          <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
            <div className="py-[clamp(16px,4vw,32px)] md:py-0">
              <section className="relative py-[clamp(16px,4vw,40px)] md:py-[5%] px-[clamp(16px,5vw,64px)] md:px-[7%] bg-transparent">
                <SystemsRespondWhenPeopleChangeSection />

              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Page;
