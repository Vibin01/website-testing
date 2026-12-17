"use client";

import Link from "next/link";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";

type BlogCardProps = {
  id?: string;
  pathName: string;
  slug?: string;
  date?: string;
  heading_highlight: string;
  img_url: string;
  heading: string;
  title: string;
};

export default function BlogCard({
  id,
  title,
  slug,
  heading_highlight,
  img_url,
  date,
  heading,
  pathName,
}: BlogCardProps) {
  const displayId = (id || slug || "").toUpperCase();

  return (
    <Link
      data-title={heading}
      className="blog-section"
      href={`/resources/blogs/${pathName}`}
    >
      <div className="group p-sm flex flex-col justify-between items-stretch bg-[#FAFCFF] border-[#D3E6FF] border  shadow-mobile-small md:shadow-web-small relative overflow-hidden rounded-md transition hover:shadow-mobile-medium md:shadow-web-medium dark:bg-neutral-900">

        <ProgressiveSvgImage src={img_url} alt={title} className="w-full h-auto object-cover rounded-md" />
        <div className="h-full flex flex-col justify-between">
          <div>

            <h4 className="text-base font-bold py-sm">{title}</h4>
          </div>
          <p className="font-medium text-xl"><span className="font-bold">{heading_highlight}</span> {heading}</p>
        </div>
      </div>
    </Link>
  );
}
