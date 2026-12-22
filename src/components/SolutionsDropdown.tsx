"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

type SolutionSubPage = {
  title: string;
  description: string;
  href: string;
};

type SolutionGroup = {
  key: string;
  label: string;
  icon: string;
  pages: SolutionSubPage[];
};

const solutionGroups: SolutionGroup[] = [
  {
    key: "employer",
    label: "Employer",
    icon: "/solutions/employer-icon.svg",
    pages: [
      {
        title: "Easy Calibrator",
        description: "Target Alignment",
        href: "/solutions/employer-alignment-system/improve-hiring-target-achievement",
      },
      {
        title: "Easy Evaluator",
        description: "Evaluation Alignment",
        href: "/solutions/employer-alignment-system/standardize-hiring-communication",
      },
      {
        title: "Easy Explorer",
        description: "Exploration Alignment",
        href: "/solutions/employer-alignment-system/analyze-hiring-workload-and-velocity",
      },
      {
        title: "Easy Facilitator",
        description: "Facilitation Alignment",
        href: "/solutions/employer-alignment-system/improve-offer-acceptance-to-joining",
      },
      {
        title: "Easy Navigator",
        description: "Signal Alignment",
        href: "/solutions/employer-alignment-system/identify-hiring-misalignment-signals",
      },
      {
        title: "Easy Predictor",
        description: "Predictive Alignment",
        href: "/solutions/employer-alignment-system/predict-hiring-drop-offs-early",
      },
      {
        title: "Easy Role Tracker",
        description: "Momentum Alignment",
        href: "/solutions/employer-alignment-system/track-hiring-progress-and-bottlenecks",
      },
    ],
  },
  {
    key: "recruiter",
    label: "Recruiter",
    icon: "/solutions/recruiter-icon.svg",
    pages: [
      {
        title: "Easy Evaluator",
        description: "Feedback Alignment",
        href: "/solutions/recruiter-alignment-system/collect-interview-feedback",
      },
      {
        title: "Easy Facilitator",
        description: "Commitment Alignment",
        href: "/solutions/recruiter-alignment-system/improve-offer-to-joining-conversion",
      },
      {
        title: "Easy Scheduler",
        description: "Coordination Alignment",
        href: "/solutions/recruiter-alignment-system/manage-interview-scheduling",
      },
      {
        title: "Easy Predictor",
        description: "Participation Alignment",
        href: "/solutions/recruiter-alignment-system/predict-interview-no-shows",
      },
    ],
  },
  {
    key: "candidate",
    label: "Candidate",
    icon: "/solutions/candidate-icon.svg",
    pages: [
      {
        title: "Easy Evaluator",
        description: "Evaluation Alignment",
        href: "/solutions/candidate-alignment-system/interview-feedback-for-candidates",
      },
      {
        title: "Easy Facilitator",
        description: "Decision Alignment",
        href: "/solutions/candidate-alignment-system/manage-job-offers",
      },
      {
        title: "Easy Scheduler",
        description: "Coordination Alignment",
        href: "/solutions/candidate-alignment-system/manage-interview-schedule",
      },
      {
        title: "Easy Reviewer",
        description: "Insights Alignment",
        href: "/solutions/candidate-alignment-system/verified-employer-interview-insights",
      },
    ],
  },

];

type SolutionsDropdownProps = {
  onClose: () => void;
};

export default function SolutionsDropdown({ onClose }: SolutionsDropdownProps) {
  const [activeTab, setActiveTab] = useState<string>("recruiter");

  const activeGroup =
    solutionGroups.find((group) => group.key === activeTab) || solutionGroups[0];

  return (
    <div className="absolute left-0 top-full z-[9999] w-full rounded-b-[clamp(6px,calc(8/1920*100vw),8px)] border border-[#D3E6FF] bg-white p-[clamp(14px,calc(22/1920*100vw),22px)] shadow-mobile-small md:shadow-web-small">
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
      <div className="grid grid-cols-[0.3fr_0.7fr] gap-md">
        {/* Left Menu */}
        <div className="border-r border-[#E5EEF9] pr-sm">
          <div className="space-y-xs">
            {solutionGroups.map((group) => {
              const isActive = activeTab === group.key;

              return (
                <button
                  key={group.key}
                  type="button"
                  onMouseEnter={() => setActiveTab(group.key)}
                  className={`flex w-full items-center justify-between rounded-[clamp(6px,calc(8/1920*100vw),8px)] p-sm text-left transition-all ${isActive ? "bg-[#EAF3FF]" : "bg-transparent"
                    }`}
                >
                  <div className="flex items-center gap-xs ">
                    <Image
                      src={group.icon}
                      alt={group.label}
                      width={20}
                      height={20}
                      className="size-iconsize-sm object-contain"
                    />
                    <span
                      className={`text-xl ${isActive
                          ? "font-bold text-[#0668E1]"
                          : "font-medium text-[#1B1C17]"
                        }`}
                    >
                      {group.label}
                    </span>
                  </div>

                  {isActive && <ChevronRight className="size-iconsize-sm text-[#1B1C17]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content */}
        <div className="grid grid-cols-2 gap-x-lg gap-y-sm">
          {activeGroup.pages.map((page, index) => (
            <Link
              key={`${page.href}-${index}`}
              href={page.href}
              onClick={onClose}
              className="rounded-md border border-transparent p-sm transition-all hover:border-[#D3E6FF] hover:bg-[#F7FBFF]"
            >
              <h3 className="text-base font-bold text-[#1B1C17] hover:text-[#0668E1]">
                {page.title}
              </h3>
              <p className="mt-xs text-xl font-medium text-[#4A4A4A]">
                {page.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}