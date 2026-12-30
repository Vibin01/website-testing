"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, HeartHandshake, RefreshCw, Search } from "lucide-react";
import { Reveal } from "@/app/home/MotionReveal";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";
import type { ResourceAudience } from "@/blog_contents";

export interface ResourceBlogCardData {
  id: string;
  pathName: string;
  title: string;
  subtitle?: string;
  description?: string;
  topic?: string;
  audience?: readonly ResourceAudience[];
  insightNumber?: string;
  coverWord?: string;
  img_url?: string;
  heading_highlight?: string;
  heading?: string;
}

const FILTER_TABS: { key: "all" | ResourceAudience; label: string }[] = [
  { key: "all", label: "All" },
  { key: "employers", label: "Employers" },
  { key: "recruiters", label: "Recruiters" },
  { key: "candidates", label: "Candidates" },
];

function CoverArt({ word }: { word?: string }) {
  const cls = "size-11 text-white/95";
  if (word === "REMINDERS") return <Bell className={cls} aria-hidden="true" strokeWidth={1.5} />;
  if (word === "MOTIVATION")
    return <HeartHandshake className={cls} aria-hidden="true" strokeWidth={1.5} />;
  return <RefreshCw className={cls} aria-hidden="true" strokeWidth={1.5} />;
}

export const BlogSection = ({ blogs }: { blogs: ResourceBlogCardData[] }) => {
  const [activeFilter, setActiveFilter] = useState<"all" | ResourceAudience>("all");
  const [query, setQuery] = useState("");
  const [hasInteracted, setHasInteracted] = useState(false);

  const filteredBlogs = useMemo(() => {
    const q = query.toLowerCase().trim();
    return blogs.filter((blog) => {
      const audienceList = blog.audience || [];
      const matchesAudience =
        activeFilter === "all" || audienceList.includes(activeFilter);
      if (!matchesAudience) return false;
      if (!q) return true;
      const blob = [
        blog.title,
        blog.subtitle,
        blog.description,
        blog.topic,
        blog.coverWord,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });
  }, [blogs, activeFilter, query]);

  const countText =
    !hasInteracted && activeFilter === "all" && query.trim() === ""
      ? `${blogs.length} published ${blogs.length === 1 ? "article" : "articles"}`
      : `${filteredBlogs.length} ${filteredBlogs.length === 1 ? "article" : "articles"} shown`;

  return (
    <section
      id="articles"
      className="scroll-mt-24 w-full border-y border-[#DEEDFF] bg-[#F2F8FF] py-[clamp(40px,calc(84/1920*100vw),84px)]"
    >
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <Reveal className="max-w-[700px]">
              <span className="mb-md inline-block rounded-full bg-[#E5F1FF] px-md py-sm text-lg font-bold uppercase tracking-widest text-[#0668E1]">
                The Resource Library
              </span>
              <h2 className="text-h2 font-extrabold leading-tight tracking-tight text-[#1B1C17]">
                Explore the Articles
              </h2>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-[#525252]">
                Thoughtful perspectives on why progress stalls—and how to
                recognise what should change.
              </p>
            </Reveal>

            <span
              id="resultCount"
              aria-live="polite"
              className="shrink-0 text-lg font-bold text-[#1B1C17]"
            >
              {countText}
            </span>
          </div>

          {/* Filter Tabs & Live Search Bar */}
          <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Filter articles by audience"
              className="flex flex-wrap gap-2.5"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setHasInteracted(true);
                      setActiveFilter(tab.key);
                    }}
                    className={`card-hover-shadow inline-flex h-10 cursor-pointer items-center justify-center rounded-full border px-5 text-lg font-bold transition-colors ${
                      isActive
                        ? "border-[#0668E1] bg-[#0668E1] text-white"
                        : "border-[#DEEDFF] bg-white text-[#1B1C17] hover:border-[#B2D0F6] hover:bg-[#F2F8FF] hover:text-[#0668E1]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <label className="relative flex w-full items-center sm:max-w-[320px]">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 size-4 text-[#0668E1]"
              />
              <input
                id="articleSearch"
                type="search"
                value={query}
                onChange={(e) => {
                  setHasInteracted(true);
                  setQuery(e.target.value);
                }}
                autoComplete="off"
                placeholder="Search insights"
                aria-label="Search article titles and topics"
                className="w-full rounded-md border border-[#DEEDFF] bg-white py-2.5 pr-4 pl-10 text-lg font-medium text-[#1B1C17] outline-none focus:border-[#0668E1]"
              />
            </label>
          </div>

          {/* 3-Column Article Grid */}
          {filteredBlogs.length > 0 ? (
            <div
              id="articleGrid"
              className="mt-7 grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredBlogs.map((blog, idx) => {
                const href = `/resources/blogs/${blog.pathName}`;
                const coverTheme = "bg-[#0668E1]";

                return (
                  <Link
                    key={blog.pathName}
                    href={href}
                    className="group block h-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0668E1]"
                  >
                    <article className="flex h-full flex-col overflow-hidden rounded-md border border-[#DEEDFF] bg-white shadow-web-mini transition-all duration-200 group-hover:border-[#B2D0F6] group-hover:shadow-web-medium">
                      <div
                        className={
                          blog.img_url
                            ? "relative block aspect-[16/9] w-full overflow-hidden border-b border-[#DEEDFF] bg-[#F2F8FF]"
                            : `flex aspect-[16/9] flex-col justify-between p-5 text-white ${coverTheme}`
                        }
                      >
                        {blog.img_url ? (
                          <ProgressiveSvgImage
                            src={blog.img_url}
                            alt={blog.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <>
                            <span className="text-lg font-bold uppercase tracking-widest text-[#DEEDFF]">
                              CONNECT EC / {blog.insightNumber || `INSIGHTS 0${idx + 1}`}
                            </span>

                            <div className="my-auto flex flex-col items-center justify-center py-2 text-center">
                              <div className="mb-2 flex size-16 items-center justify-center rounded-full border border-white/30 bg-white/15">
                                <CoverArt word={blog.coverWord} />
                              </div>
                              <span className="exo-2 text-h5 font-extrabold tracking-widest text-white">
                                {blog.coverWord || "INSIGHTS"}
                              </span>
                            </div>

                            <span className="text-center text-lg font-bold uppercase tracking-widest text-[#DEEDFF]">
                              ALIGNMENT · CONTINUITY
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-[clamp(18px,calc(26/1920*100vw),26px)]">
                        {blog.topic && (
                          <span className="w-fit rounded-full bg-[#EEF6FF] px-3 py-1 text-lg font-bold text-[#0668E1]">
                            {blog.topic}
                          </span>
                        )}

                        <h3 className="exo-2 mt-3 text-h5 font-extrabold leading-snug text-[#1B1C17] transition-colors duration-200 group-hover:text-[#0668E1]">
                          {blog.title}
                        </h3>

                        {blog.subtitle && (
                          <p className="mt-1.5 text-xl font-bold leading-snug text-[#0668E1]">
                            {blog.subtitle}
                          </p>
                        )}

                        {blog.description && (
                          <p className="mt-2.5 mb-5 text-xl font-medium leading-relaxed text-[#525252]">
                            {blog.description}
                          </p>
                        )}

                        <span className="mt-auto inline-flex items-center gap-1.5 text-lg font-bold text-[#1B1C17] transition-colors duration-200 group-hover:text-[#0668E1]">
                          <span>Read article</span>
                          <ArrowRight
                            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div
              id="emptyState"
              className="mt-8 rounded-md border border-[#DEEDFF] bg-white px-6 py-10 text-center text-base font-medium text-[#525252]"
            >
              No articles match your search. Try another topic or search term.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
