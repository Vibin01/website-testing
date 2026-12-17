"use client";
import BlogCard from "@/components/common/BlogCard";
import { getAllBlogs } from "@/lib/mdx";
import Image from "next/image";
import React, { useState } from "react";


export const BlogSection = ({ blogs }: { blogs: any[] }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleBlogs = showAll ? blogs : blogs.slice(0, 3);

  return (
    <section className="relative py-[clamp(24px,6vw,64px)] px-0 md:px-[4%]">
      <h2 className="mb-[clamp(24px,5vw,64px)] text-h2 font-extrabold text-center">
        Every article and framework is designed to help you:
      </h2>
      <div className="grid grid-cols-1 gap-xl md:grid-cols-3">
        {visibleBlogs.map((blog: any) => (
          <BlogCard key={blog.pathName} {...blog} />
        ))}
      </div>

     {blogs.length > 3 && (
  <div className="mt-7 flex justify-center">
    <button
      onClick={() => setShowAll((prev) => !prev)}
      className="h-[clamp(36px,4vw,42px)] rounded-[6px] border border-[#0668E1] px-lg text-xl font-bold text-[#0668E1]"
    >
      {showAll ? "Show Less" : "See All"}
    </button>
  </div>
)}
    </section>
  );
};
