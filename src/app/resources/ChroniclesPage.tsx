import React from "react";
import { ChroniclesData } from "@/data/ResourcesPageData";
import Image from "next/image";
import Link from "next/link";
const ChroniclesPage = () => {
  return (
    <>
      <section className="py-[clamp(28px,calc(64/1920*100vw),64px)] lg:py-[5%] px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] flex flex-col md:items-center">
        <h2 className="text-[clamp(20px,calc(38/var(--width)*100vw),39.5px)] font-bold text-center mb-6 md:mb-8">
          Curated content Tailored to your role
        </h2>
        <p className="text-center mb-5 md:mb-0 md:px-[20%] text-base font-medium">
          Behind-the-scenes stories of the challenges that sparked EC. Honest
          problems. Honest solutions. One platform built to transform hiring and
          make it EASY.
        </p>
        <div className="mt-[clamp(24px,calc(56/1920*100vw),56px)] grid md:grid-cols-2 !justify-center lg:grid-cols-3 mx-auto gap-md md:gap-sm">
          {ChroniclesData.map((item, index) => (
            <Link
              key={index}
              href={`/resources/${item.path}`}
              className={`h-full w-full mx-auto ${
                index === 2 &&
                "md:mt-6 lg:mt-0 md:col-span-2 md:max-w-[440px] lg:max-w-max lg:col-span-1 "
              }`}
            >
              <div className="flex flex-col h-full px-1 cursor-pointer">
                <h3 className="mb-2 lg:mb-5 text-[clamp(18px,calc(26/var(--width)*100vw),27.5px)] font-semibold">
                  {item.role}
                </h3>

                {/* Card content */}
                <div data-card-role={item.role} className="solution-card group flex p-3 xl:p-4 bg-[#FFFFFF] rounded-sm h-full">
                  <div className="w-[26%] flex items-center mr-3">
                    <Image
                      src={item.icon}
                      alt={item.icon_alt || "icons"}
                      width={1080}
                      height={1080}
                      className="w-auto h-full object-contain transition-transform duration-300 ease-in-out group-hover:scale-105"
                    />
                  </div>
                  <div className="w-[74%] flex flex-col justify-center">
                    <h4 className="mb-2 lg:mb-3 text-[#0668E1] text-[clamp(13.5px,calc(18/var(--width)*100vw),19.5px)] font-bold">
                      {item.title}
                    </h4>

                    <p className="text-start text-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default ChroniclesPage;
