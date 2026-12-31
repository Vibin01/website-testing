"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RiMenu5Fill } from "react-icons/ri";
import { ArrowUpRight, Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import ProgressiveSvgImage from "@/components/common/ProgressiveSvgImage";

const authOptions = [
  {
    label: "Employer",
    subtitle: "Start your free employer workspace",
    icon: "/icons/employer-round-icon.svg",
    href: "https://employer.connectec.app/register",
  },
  {
    label: "Recruiter",
    subtitle: "Get the free Connect EC app",
    icon: "/icons/recruiters-round-icon.svg",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
  {
    label: "Candidate",
    subtitle: "Get the free Connect EC app",
    icon: "/icons/candidate-round-icon.svg",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
];

export default function MobileMenu({
  isMenuOpen,
  setIsMenuOpen,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showAuthSheet, setShowAuthSheet] = useState(true);
  const toggleDropdown = (menu: string) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Menu Button */}
      <button
        className="relative z-50 lg:hidden"
        onClick={() => {
          const newState = !isMenuOpen;
          setIsMenuOpen(newState);
        }}
        aria-label="Open menu"
      >
        {!isMenuOpen && <RiMenu5Fill className="h-6 w-6 " />}
      </button>

      {/* Mobile Menu */}
      <div
        className={`fixed left-0 top-0 z-[99999] flex h-[100dvh] w-full flex-col overflow-y-auto bg-[#F8F8F8] transition-all duration-300 lg:hidden ${isMenuOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
          }`}
      >
        <div
          className={`flex items-center justify-between border-b border-[#DCEBFF] px-[clamp(16px,calc(24/1920*100vw),24px)] py-[clamp(14px,calc(24/1920*100vw),24px)]`}
        >
          <div className="flex items-center gap-md">
            <Image
              src="/Connect_EC_Logo.svg"
              alt="Logo"
              width={160}
              height={32}
              className="h-auto w-[clamp(130px,40vw,170px)]"
              style={{ height: "auto" }}
            />
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
            className="p-1 rounded-[clamp(6px,calc(8/1920*100vw),8px)] text-[#1B1C17] hover:text-[#0668E1] cursor-pointer"
          >
            <X className="size-iconsize-xl" />
          </button>
        </div>

        {/* Menu */}
        <div
          className={`flex-1 px-[clamp(16px,calc(24/1920*100vw),24px)] ${
            showAuthSheet ? "pointer-events-none" : ""
          }`}
        >
          <nav className="flex flex-col">
            {/* Home */}
            <Link
              href="/"
              onClick={handleCloseMenu}
              className="border-b border-[#E5E5E5] py-md text-base font-medium text-[#1B1C17]"
            >
              Home
            </Link>

            {/* Employers */}
            <Link
              href="/employer-alignment-system"
              onClick={handleCloseMenu}
              className="border-b border-[#E5E5E5] py-md text-base font-medium text-[#1B1C17]"
            >
              Employers
            </Link>

            {/* Recruiters */}
            <Link
              href="/recruiter-alignment-system"
              onClick={handleCloseMenu}
              className="border-b border-[#E5E5E5] py-md text-base font-medium text-[#1B1C17]"
            >
              Recruiters
            </Link>

            {/* Candidates */}
            <Link
              href="/candidate-alignment-system"
              onClick={handleCloseMenu}
              className="border-b border-[#E5E5E5] py-md text-base font-medium text-[#1B1C17]"
            >
              Candidates
            </Link>

            {/* Solutions */}
            <div className="border-b border-[#E5E5E5]">
              <div
                className="flex items-center justify-between py-md "
                onClick={() => toggleDropdown("Solutions")}
              >
                <span
                  className={`text-base font-medium ${openDropdown === "Solutions"
                      ? "text-[#0668E1]"
                      : "text-[#1B1C17]"
                    }`}
                >
                  Solutions
                </span>

                <span className="text-[#0668E1]">
                  {openDropdown === "Solutions" ? (
                    <Minus className="size-4.5" aria-hidden="true" />
                  ) : (
                    <Plus className="size-4.5" aria-hidden="true" />
                  )}
                </span>
              </div>

              {/* FIRST PAGE */}
              {openDropdown === "Solutions" && (
                <div className="flex flex-col gap-2.5 pb-4 pt-1">
                  {/* Employers */}
                  <details className="group rounded-lg border border-[#DEEDFF] bg-white">
                    <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-base font-bold text-[#1B1C17] group-open:text-[#0668E1]">
                      <span>Employers</span>
                      <span className="flex items-center gap-2.5">
                        <span className="text-lg font-medium text-[#727272]">
                          7 solutions
                        </span>
                        <span className="text-[#0668E1]">
                          <Plus className="size-4 group-open:hidden" aria-hidden="true" />
                          <Minus className="hidden size-4 group-open:block" aria-hidden="true" />
                        </span>
                      </span>
                    </summary>

                    <div className="flex flex-col gap-1 border-t border-[#DEEDFF] px-4 py-2.5">
                      <Link
                        href="/solutions/employer-alignment-system/improve-hiring-target-achievement"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Calibrator
                      </Link>

                      <Link
                        onClick={handleCloseMenu}
                        href="/solutions/employer-alignment-system/analyze-hiring-workload-and-velocity"
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Explorer
                      </Link>

                      <Link
                        onClick={handleCloseMenu}
                        href="/solutions/employer-alignment-system/identify-hiring-misalignment-signals"
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Navigator
                      </Link>

                      <Link
                        href="/solutions/employer-alignment-system/track-hiring-progress-and-bottlenecks"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Role Tracker
                      </Link>

                      <Link
                        href="/solutions/employer-alignment-system/standardize-hiring-communication"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Evaluator
                      </Link>

                      <Link
                        onClick={handleCloseMenu}
                        href="/solutions/employer-alignment-system/improve-offer-acceptance-to-joining"
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Facilitator
                      </Link>

                      <Link
                        onClick={handleCloseMenu}
                        href="/solutions/employer-alignment-system/predict-hiring-drop-offs-early"
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Predictor
                      </Link>
                    </div>
                  </details>

                  {/* Recruiters */}
                  <details className="group rounded-lg border border-[#DEEDFF] bg-white">
                    <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-base font-bold text-[#1B1C17] group-open:text-[#0668E1]">
                      <span>Recruiters</span>
                      <span className="flex items-center gap-2.5">
                        <span className="text-lg font-medium text-[#727272]">
                          4 solutions
                        </span>
                        <span className="text-[#0668E1]">
                          <Plus className="size-4 group-open:hidden" aria-hidden="true" />
                          <Minus className="hidden size-4 group-open:block" aria-hidden="true" />
                        </span>
                      </span>
                    </summary>

                    <div className="flex flex-col gap-1 border-t border-[#DEEDFF] px-4 py-2.5">
                      <Link
                        href="/solutions/recruiter-alignment-system/manage-interview-scheduling"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Scheduler
                      </Link>

                      <Link
                        href="/solutions/recruiter-alignment-system/predict-interview-no-shows"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Predictor
                      </Link>

                      <Link
                        href="/solutions/recruiter-alignment-system/collect-interview-feedback"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Evaluator
                      </Link>

                      <Link
                        href="/solutions/recruiter-alignment-system/improve-offer-to-joining-conversion"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Facilitator
                      </Link>
                    </div>
                  </details>

                  {/* Candidates */}
                  <details className="group rounded-lg border border-[#DEEDFF] bg-white">
                    <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-base font-bold text-[#1B1C17] group-open:text-[#0668E1]">
                      <span>Candidates</span>
                      <span className="flex items-center gap-2.5">
                        <span className="text-lg font-medium text-[#727272]">
                          4 solutions
                        </span>
                        <span className="text-[#0668E1]">
                          <Plus className="size-4 group-open:hidden" aria-hidden="true" />
                          <Minus className="hidden size-4 group-open:block" aria-hidden="true" />
                        </span>
                      </span>
                    </summary>

                    {/* SECOND PAGE */}
                    <div className="flex flex-col gap-1 border-t border-[#DEEDFF] px-4 py-2.5">
                      <Link
                        href="/solutions/candidate-alignment-system/manage-interview-schedule"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Scheduler
                      </Link>

                      <Link
                        href="/solutions/candidate-alignment-system/verified-employer-interview-insights"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Reviewer
                      </Link>

                      <Link
                        href="/solutions/candidate-alignment-system/interview-feedback-for-candidates"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Evaluator
                      </Link>

                      <Link
                        href="/solutions/candidate-alignment-system/manage-job-offers"
                        onClick={handleCloseMenu}
                        className="py-1.5 text-xl font-medium text-[#303030] hover:text-[#0668E1]"
                      >
                        Easy Facilitator
                      </Link>
                    </div>
                  </details>
                </div>
              )}
            </div>

            {/* Resources */}
            {/* <div className="border-b border-[#E5E5E5]">
              <div
                className="flex items-center justify-between py-md "
                onClick={() => toggleDropdown("Resources")}
              >
                <span
                  className={`text-base font-medium ${
                    openDropdown === "Resources"
                      ? "text-[#0668E1]"
                      : "text-[#1B1C17]"
                  }`}
                >
                  Resources
                </span>

                <span
                  className={`text-base transition-transform duration-300 ${
                    openDropdown === "Resources"
                      ? "rotate-180 text-[#0668E1]"
                      : ""
                  }`}
                >
                  <FaChevronDown className="size-iconsize-sm" />
                </span>
              </div>

              {openDropdown === "Resources" && (
                <div className="flex flex-col gap-3 pb-6">
                  <Link
                    href="/resources/blogs"
                    onClick={handleCloseMenu}
                    className=" flex gap-xs rounded-md border border-transparent  p-sm transition-all hover:border-[#D3E6FF] hover:bg-[#F7FBFF]"
                  >
                    <img
                      src={"/resources/icons/blogs-icon.svg"}
                      alt={"icon"}
                      className="size-iconsize-md mt-1"
                    />

                    <div className="flex flex-col">
                      <h3 className="text-base font-bold text-[#0668E1]-">
                        Blogs
                      </h3>

                      <p className=" mt-xs text-xl font-medium">
                        Decode Signals. Understand decisions.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/resources/alignment-test"
                    onClick={handleCloseMenu}
                    className="flex gap-xs rounded-md border border-transparent hover:border-[#D3E6FF] hover:bg-[#F4F9FF] p-sm"
                  >
                    <img
                      src={"/resources/icons/alignment-test-icon.svg"}
                      alt={"icon"}
                      className="size-iconsize-md mt-1"
                    />
                    <div className="flex flex-col">
                      <h3 className="text-base font-bold text-[#0668E1]">
                        Alignment Test
                      </h3>

                      <p className="mt-xs text-xl font-medium">
                        Reveal patterns. Align Decisions.
                      </p>
                    </div>
                  </Link>
                </div>
              )}
            </div> */}

            <Link
              href="/resources"
              onClick={handleCloseMenu}
              className="border-b border-[#E5E5E5] py-md text-base font-medium text-[#1B1C17]"
            >
              Resources
            </Link>

            {/* Pricing */}
            <Link
              href="/hiring-platform-pricing"
              onClick={handleCloseMenu}
              className="border-b border-[#E5E5E5] py-md text-base font-medium text-[#1B1C17]"
            >
              Pricing
            </Link>
          </nav>
        </div>
        {!showAuthSheet && (
          <div className="px-[clamp(16px,calc(24/1920*100vw),24px)]">
            <button
              onClick={() => setShowAuthSheet(true)}
              className="mt-xl w-full rounded-[clamp(6px,calc(8/1920*100vw),8px)] bg-[#0668E1] py-sm text-base font-semibold text-white"
            >
              Get Started Free
            </button>
          </div>
        )}
        {/* Backdrop for Auth Bottom Sheet */}
        <div
          aria-hidden="true"
          onClick={() => setShowAuthSheet(false)}
          className={`fixed inset-0 z-[999998] bg-black/25 transition-opacity duration-500 ${
            showAuthSheet
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Auth Bottom Sheet */}
        <div
          aria-hidden={!showAuthSheet}
          className={`fixed bottom-0 left-0 z-[999999] w-full rounded-t-xl bg-white shadow-web-large transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showAuthSheet
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "translate-y-full opacity-0 pointer-events-none"
            }`}
        >
          <div className="flex items-start justify-between gap-2 border-b border-[#E5E5E5] px-4 py-3">
            <div>
              <h2 className="exo-2 text-h5 font-extrabold leading-tight text-[#1B1C17]">
                Choose your access
              </h2>
              <p className="mt-0.5 text-base font-medium leading-snug text-[#525252]">
                Connect to the workspace or app that fits your role.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAuthSheet(false)}
              aria-label="Close get started options"
              className="rounded-sm p-1 cursor-pointer text-[#B3B3B3] hover:text-[#1B1C17]"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 px-4 py-3">
            {authOptions.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} — ${item.subtitle}`}
                className="flex items-center justify-between gap-2.5 rounded-md border border-[#DEEDFF] bg-white px-3 py-2.5 text-[#1B1C17] transition hover:border-[#B2D0F6] hover:bg-[#EEF6FF] hover:text-[#0668E1]"
              >
                <div className="flex items-center gap-3">
                  <ProgressiveSvgImage
                    src={item.icon}
                    alt={item.label}
                    className="size-iconsize-md shrink-0 object-contain"
                  />
                  <span>
                    <span className="block text-base font-bold leading-snug">
                      {item.label}
                    </span>
                    <small className="block text-xl font-medium text-[#525252]">
                      {item.subtitle}
                    </small>
                  </span>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#0668E1]"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
