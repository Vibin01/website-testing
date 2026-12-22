import React from "react";

interface BannerSectionProps {
  data: {
    title: string;
    content: string;
  };
}

export const EasyBannerSection = ({ data }: BannerSectionProps) => {
  return (
    <>
      <div className="mt-lg lg:mt-0 lg:w-full flex flex-col items-center justify-center md:border-white bg-white md:bg-[#FFFFFF66] rounded-lg shadow-mobile-small md:shadow-none md:border-[2px] py-[clamp(24px,calc(60/1920*100vw),60px)] px-[clamp(16px,calc(48/1920*100vw),48px)]">
        <h1 className="md:flex md:gap-md items-center text-[clamp(20px,calc(38/var(--width)*100vw),39.5px)] font-bold mb-lg lg:mb-xl text-center">
          {data.title}
          <span className="flex justify-center mt-2 md:mt-0 text-center space-x-1.5 md:space-x-3">
            {["E", "A", "S", "Y", "!"].map((word, index) => (
              <span
                key={index}
                className="flex justify-center items-center size-[clamp(32px,calc(52/var(--width)*100vw),62px)] text-[clamp(18px,calc(30/var(--width)*100vw),31.5px)] font-extrabold italic border rounded-[clamp(6px,calc(8/1920*100vw),8px)] md:rounded-[clamp(6px,calc(10/1920*100vw),10px)] lg:rounded-md border-white shadow-mobile-medium text-[#0668E1] bg-[radial-gradient(54.17%_54.17%_at_50%_50%,rgba(255,255,255,0.06)0%,rgba(255,255,255,0.6)_100%)]"
              >
                {word}
              </span>
            ))}
          </span>
        </h1>
        <p className="font-medium text-base text-center mx-auto">
          {data.content}
        </p>
      </div>
    </>
  );
};
