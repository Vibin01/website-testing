import AlignmentTabs from "./AlignmentTabAnimation";

export const HeroSection = () => {
  return (
    <section className="flex items-center justify-center px-0 pt-[clamp(36px,calc(76/1920*100vw),76px)] pb-[clamp(36px,calc(76/1920*100vw),76px)]">
      <div className="mt-[clamp(12px,calc(28/1920*100vw),28px)] flex w-full flex-col items-center justify-center text-center">
        <p className="font-extrabold text-h5 text-[#0668E1]">
          Hiring Alignment{" "}
          <span className="inline-flex  gap-xs">
            System
            <img
              src={"/icons/tm-badge.svg"}
              alt="tm-badge"
              className="size-iconsize-sm inline scale-90"
            />
          </span>
        </p>

        <h1 className="font-extrabold text-[clamp(30px,calc(62_/_1920*100vw,80px)] pb-lg leading-tight">
          Alignment Preserves
          <br /><span className="text-[#0668E1]"> Hiring Continuity</span>
        </h1>
        <div className="w-full">
          <AlignmentTabs />

        </div>
      </div>
    </section>
  );
};


