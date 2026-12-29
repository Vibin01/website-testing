"use client";

import type { RoleAlignmentPageData } from "./types";

export default function ClosingRolePreview({
  roleId,
}: {
  roleId: RoleAlignmentPageData["roleId"];
}) {
  const alt =
    roleId === "employer"
      ? "Connect EC employer alignment workspace preview"
      : roleId === "recruiter"
        ? "Connect EC recruiter mobile app preview"
        : "Connect EC candidate mobile app preview";

  return (
    <div className="relative mx-auto flex w-full max-w-[526px] items-end justify-center lg:ml-auto lg:mr-0">
      <img
        src="/connect-ec-app-mockup.svg"
        alt={alt}
        loading="lazy"
        className="block h-auto w-full object-contain object-bottom"
      />
    </div>
  );
}
