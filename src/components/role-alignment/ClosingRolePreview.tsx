"use client";

import type { RoleAlignmentPageData } from "./types";

const PREVIEW_CONFIG: Record<
  RoleAlignmentPageData["roleId"],
  { src: string; alt: string }
> = {
  employer: {
    src: "/employer/employer-alignment-preview.svg",
    alt: "Connect EC employer alignment workspace preview",
  },
  recruiter: {
    src: "/recruiters/recruiter-alignment-preview.svg",
    alt: "Connect EC recruiter mobile app preview",
  },
  candidate: {
    src: "/candidate/candidate-alignment-preview.svg",
    alt: "Connect EC candidate mobile app preview",
  },
};

export default function ClosingRolePreview({
  roleId,
}: {
  roleId: RoleAlignmentPageData["roleId"];
}) {
  const { src, alt } = PREVIEW_CONFIG[roleId];
  const isEmployer = roleId === "employer";

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[526px] justify-center lg:ml-auto lg:mr-0 ${
        isEmployer ? "items-center" : "items-end"
      }`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`block h-auto w-full object-contain ${
          isEmployer ? "object-center" : "object-bottom"
        }`}
      />
    </div>
  );
}
