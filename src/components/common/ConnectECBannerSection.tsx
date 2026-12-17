
interface BannerSectionProps {
  data: {
    title: string;
    content: string;
  };
}
export default function ConnectECSection({ data }: BannerSectionProps) {
  return (
    <section className="relative bg-[#FFFFFF1A] pt-xl lg:pt-0">
      <div className="mx-auto px-[clamp(8px,3vw,36px)]">
        <div className="bg-[#FFFFFF33] md:bg-[#FFFFFF1A] rounded-lg shadow-mobile-small md:shadow-web-small p-[clamp(16px,3vw,40px)] text-center relative">
          <div className="absolute -top-3 md:-top-3 lg:-top-6 xl:-top-7 left-1/2 -translate-x-1/2 min-w-[clamp(200px,62vw,300px)]">
            <span className="inline-block bg-[#FFFFFF] rounded-[40px] border px-[clamp(24px,8vw,64px)] py-[clamp(6px,1.4vw,14px)] text-[clamp(18px,calc(32/var(--width)*100vw),33.5px)] font-extrabold text-[#0668E1] shadow-mobile-small md:shadow-web-small whitespace-nowrap">
              Connect EC
            </span>
          </div>

          {/* Subheading */}
          <h3 className="text-[clamp(17px,calc(26/var(--width)*100vw),27.5px)] italic font-[#1B1C17] font-extrabold my-[clamp(20px,4vw,36px)]">
            {data.title}{" "}
          </h3>

          {/* Description */}
          <p className="text-[#1B1C17] text-base font-medium mb-md">
            {data.content}
          </p>
        </div>
      </div>
    </section>
  );
}
