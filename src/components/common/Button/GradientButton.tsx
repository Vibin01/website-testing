"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { ShowDesktopWarning } from "../Toast/ShowDesktopWarning";
import { cn } from "@/lib/utils";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.primethic.connectec";
const EMPLOYER_URL = "https://employer.connectec.app/register";
const RECRUITER_URL =
  "https://play.google.com/store/apps/details?id=com.primethic.connectec";

type GradientButtonVariant = "primary" | "outline" | "white" | "ghostDark";

type GradientButtonProps = {
  text: string;
  link?: string;
  className?: string;
  textClassName?: string;
  variant?: GradientButtonVariant;
  onClick?: () => void;
};

const VARIANT_STYLES: Record<GradientButtonVariant, string> = {
  primary:
    "border-[2px] border-[#0668E1] bg-[linear-gradient(203.87deg,#0075FF_15.37%,#0668E1_84.69%)] text-white hover:shadow-[0_8px_25px_rgba(0,117,255,0.35)] hover:brightness-105",
  outline:
    "border-[2px] border-[#0668E1] bg-white text-[#0668E1] hover:bg-[#EEF6FF] hover:shadow-[0_8px_25px_rgba(6,104,225,0.16)]",
  white:
    "border-[2px] border-white bg-white text-[#0668E1] hover:bg-[#EEF6FF] hover:shadow-[0_8px_25px_rgba(255,255,255,0.28)]",
  ghostDark:
    "border-[2px] border-white/55 bg-white/10 text-white hover:bg-white/20 hover:border-white hover:shadow-[0_8px_25px_rgba(255,255,255,0.2)]",
};

export const GradientButton = ({
  text,
  link,
  className = "",
  textClassName = "",
  variant = "primary",
  onClick,
}: GradientButtonProps) => {
  const pathname = usePathname() || "";

  const isCandidate =
    pathname.includes("candidate") || link?.includes("candidate");
  const isRecruiter =
    pathname.includes("recruiter") || link?.includes("recruiter");
  const isEmployer =
    pathname.includes("employer") ||
    link?.includes("employer") ||
    (!isCandidate && !isRecruiter);

  const showDesktopWarning = () => {
    toast.custom((t) => <ShowDesktopWarning toastId={t} />);
  };

  const isAnchorLink = Boolean(link && link.startsWith("#"));
  const isInternalLink = Boolean(link && link.startsWith("/"));
  const isPlayStoreLink = Boolean(link && link.includes("play.google.com"));

  const desktopUrl = isCandidate
    ? PLAY_STORE_URL
    : isRecruiter
      ? link && link.trim() !== ""
        ? link
        : RECRUITER_URL
      : link && link.trim() !== ""
        ? link
        : EMPLOYER_URL;

  const buttonBaseStyle = cn(
    "group flex justify-center cursor-pointer items-center gap-2 font-bold text-xl w-fit max-w-full min-h-btn-h py-2 rounded-sm px-[clamp(14px,calc(28/1920*100vw),28px)] text-center transition-[color,background-color,border-color,box-shadow] duration-200",
    VARIANT_STYLES[variant]
  );

  const renderArrow = () => (
    <ArrowRight className="size-iconsize-sm shrink-0" aria-hidden="true" />
  );

  // Same-page anchor or internal route navigation
  if (isAnchorLink || isInternalLink) {
    const TargetTag = isInternalLink ? Link : "a";
    return (
      <TargetTag
        href={link as string}
        id={text}
        onClick={onClick}
        className={cn(buttonBaseStyle, className)}
      >
        <span className={cn("min-[360px]:whitespace-nowrap", textClassName)}>
          {text}
        </span>
        {renderArrow()}
      </TargetTag>
    );
  }

  return (
    <>
      {/* Mobile: Candidate & explicit Play Store links -> Play Store */}
      {(isCandidate || isPlayStoreLink) && (
        <a
          href={isPlayStoreLink && link ? link : PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          id={text}
          onClick={onClick}
          className={cn(buttonBaseStyle, className, "flex md:hidden")}
        >
          <span className={cn("min-[360px]:whitespace-nowrap", textClassName)}>
            {text}
          </span>
          {renderArrow()}
        </a>
      )}

      {/* Mobile: Employer & Recruiter non-PlayStore web links -> Show Desktop Warning */}
      {!isCandidate && !isPlayStoreLink && (isEmployer || isRecruiter) && (
        <button
          type="button"
          onClick={() => {
            showDesktopWarning();
            onClick?.();
          }}
          id={text}
          className={cn(buttonBaseStyle, className, "flex md:hidden")}
        >
          <span className={cn("min-[360px]:whitespace-nowrap", textClassName)}>
            {text}
          </span>
          {renderArrow()}
        </button>
      )}

      {/* Desktop: Candidate -> Play Store, Employer/Recruiter -> Destination in new tab */}
      <a
        href={desktopUrl}
        target="_blank"
        rel="noopener noreferrer"
        id={text}
        onClick={onClick}
        className={cn(buttonBaseStyle, className, "hidden md:flex")}
      >
        <span className={cn("min-[360px]:whitespace-nowrap", textClassName)}>
          {text}
        </span>
        {renderArrow()}
      </a>
    </>
  );
};
