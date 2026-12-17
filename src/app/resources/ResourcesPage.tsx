import { HeroData } from "@/data/ResourcesPageData";
import Image from "next/image";
import React from "react";
import { getAllBlogs } from "@/blog_contents";
import ChroniclesPage from "./ChroniclesPage";
import { BlogSection } from "./BlogSection";
import dynamic from "next/dynamic";

export const ResourcesPage = () => {
  const blogs = getAllBlogs();

  return (
    <>
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
      <section className="relative py-[clamp(24px,6vw,56px)] md:py-0 px-[clamp(16px,5vw,64px)]">
        <div className="mx-auto text-center mt-[clamp(16px,4vw,40px)] py-[clamp(44px,8vw,104px)]">
          {/* Top Label */}
          <p className="text-base font-bold tracking-wide text-[#2C2C2C]">
            CONNECT EC — RESOURCES
          </p>

          {/* Main Heading */}
          <h1 className="mt-4 text-h1 font-extrabold text-[#0668E1]">
            From Insight to Alignment
          </h1>

          {/* Description */}
          <p className="w-full sm:w-[80%] md:w-[70%] mx-auto mt-6 text-base font-medium text-[#2C2C2C]">
            Welcome to the Connect EC Resource Library. We go beyond best
            practices to reveal how hiring actually works — across candidates,
            recruiters, and employers.
          </p>
        </div>

        <BlogSection blogs={blogs} />
      </section>
      </div>
    </>
  );
};
