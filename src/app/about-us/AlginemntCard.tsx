"use client";

import { ShowDesktopWarning } from "@/components/common/Toast/ShowDesktopWarning";
import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import React from "react";
import { BsArrowUpRightCircleFill } from "react-icons/bs";
import { IoPersonSharp } from "react-icons/io5";
import { MdGroups } from "react-icons/md";
import { PiArrowsLeftRightBold } from "react-icons/pi";
import { VscArrowBoth } from "react-icons/vsc";
import { toast } from "sonner";

const withinRoles = [
  {
    role: "Candidates",
    img: "/icons/candidate-icon.svg",
    // url: "/resources/alignment-test/register?mode=single&phase=uncertainty&role=candidate",
    url: "/resources/alignment-test/register?mode=single&phase=uncertainty",

  },
  {
    role: "Recruiters",
    img: "/icons/recruiter-icon.svg",
    // url: "/resources/alignment-test/register?mode=single&phase=uncertainty&role=recruiter",
    url: "/resources/alignment-test/register?mode=single&phase=uncertainty",

  },
  {
    role: "Employers",
    img: "/icons/employer-icon.svg",
    // url: "/resources/alignment-test/register?mode=single&phase=uncertainty&role=employer",
    url: "/resources/alignment-test/register?mode=single&phase=uncertainty",

  },
];
const acrossRoles = [
  {
    role: "Candidates",
    img: "/icons/candidate-icon.svg",
    url: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
  {
    role: "Recruiters",
    img: "/icons/recruiter-icon.svg",
    url: "https://recruiter.connectec.app/register",
  },
  {
    role: "Employers",
    img: "/icons/employer-icon.svg",
    url: "https://employer.connectec.app/register",
  },
];

const mobileAcrossRoles = [
  {
    role: "Candidates",
    img: "/icons/candidate-icon.svg",
    url: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
    type: "link",
  },
  {
    role: "Recruiters",
    img: "/icons/recruiter-icon.svg",
    url: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
    type: "link",
  },
  {
    role: "Employers",
    img: "/icons/employer-icon.svg",
    url:"",
    type: "toast",
  },
];

      const showDesktopWarning = () => {
  toast.custom((t) => (
         <ShowDesktopWarning toastId={t}/>
     
  ));
};

export default function AlignmentCards() {
  return (
    <div className="grid  md:grid-cols-[1fr_auto_1fr] gap-xl ">
      {/* ALIGNMENT WITHIN */}
      <div className="md:pr-xl">
        <div className="mb-md flex items-center">
          <h3 className="flex items-center text-base font-bold uppercase gap-sm">
            <span
              className="
                   rounded-sm
                   scale-90
                   size-iconsize-md
                   flex justify-center items-center
                  transition-all
                  bg-[#0668E1]

                "
            >
              <IoPersonSharp
                className="
                  scale-110
                    text-white
                  "
              />
            </span>
            Alignment Within
          </h3>
        </div>

        <p className="mb-sm text-base font-medium">
          Understand how decisions shift within hiring situations.
        </p>

        <div className="mb-sm flex items-center gap-[clamp(4px,calc(13/1920*100vw),13px)]">
          {withinRoles.map((role, index) => (
            <div key={role.role} className="flex flex-1 min-w-0 items-center gap-[clamp(4px,calc(13/1920*100vw),13px)] md:flex-initial">
              <Link
                href={role.url}
                className="
                  group
                  flex
                  w-full
                  flex-col
                  items-start
                  gap-xs
                  rounded-md
                  border
                  border-[#DEEDFF]
                  p-[clamp(6px,calc(13/1920*100vw),13px)]
                  shadow-mobile-small md:shadow-web-small
                 
                  transition-all
                  duration-300
                  hover:border-[#0668E1]
                  hover:text-[#0668E1]
                "
              >
                <div className="flex w-full items-center justify-between">
                  <img
                    src={role.img}
                    alt={role.role}
                    className="size-iconsize-sm scale-110"
                  />
                  <BsArrowUpRightCircleFill
                    className="
                    size-iconsize-sm
                    scale-85
                    opacity-0
                    
text-[#0668E1]
                    group-hover:opacity-100
                  "
                  />
                </div>
                <span className="text-[clamp(11px,calc(16/var(--width)*100vw),17.5px)] font-medium">{role.role}</span>
              </Link>

              {index < acrossRoles.length - 1 && (
                <div className="w-[clamp(8px,2.5vw,20px)] h-full flex shrink-0 justify-center items-center">
                  <span className="block bg-[#DEEDFF] h-[50px] md:h-iconsize-2xl w-[2px]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mb-sm text-base font-medium">
          Hiring outcomes depend on how each participant responds to changing
          hiring conditions.
        </p>

        <p className="text-base font-medium">
          Understanding these decision patterns creates Alignment Within.
        </p>
      </div>
      <div className=" bg-[#DEEDFF] w-full md:w-[2px] h-[2px] md:h-full " />
      {/* ALIGNMENT ACROSS */}
      <div>
        <div className="mb-md flex items-center">
          <h3 className="flex items-center text-base font-bold uppercase gap-sm">
            <span
              className="
                   rounded-sm
                   scale-90
                   size-iconsize-md
                   flex justify-center items-center
                  transition-all
                  bg-[#0668E1]

                "
            >
              <MdGroups
                className="
                  scale-110
                    text-white
                  "
              />
            </span>
            Alignment Across
          </h3>
        </div>

        <p className="mb-sm text-base font-medium">
          Maintain continuity across hiring interactions.
        </p>

        <div className="mb-sm flex items-center gap-[clamp(4px,calc(13/1920*100vw),13px)]">
          <div className="flex w-full items-center gap-[clamp(4px,calc(13/1920*100vw),13px)]">
  {/* Mobile */}
  <div className="flex w-full md:hidden items-center gap-[clamp(4px,calc(13/1920*100vw),13px)]">
    {mobileAcrossRoles.map((role, index) => (
      <React.Fragment key={role.role}>
        {role.type === "toast" ? (
          <button
            type="button"
            onClick={showDesktopWarning}
            className={`cursor-pointer
              group
              flex
              flex-1
              min-w-0
              flex-col
              items-start
              gap-xs
              rounded-[clamp(6px,calc(8/1920*100vw),8px)]
              border
              border-[#DEEDFF]
              p-[clamp(6px,calc(13/1920*100vw),13px)]
              shadow-mobile-small md:shadow-web-small
              transition-all
              duration-300
              hover:border-[#0668E1]
              hover:text-[#0668E1]
            `}
          >
            <div className="flex w-full items-center justify-between">
              <img
                src={role.img}
                alt={role.role}
                className="size-iconsize-sm scale-110"
              />

              <BsArrowUpRightCircleFill
                className="
                  size-iconsize-sm
                  scale-85
                  opacity-0
                  text-[#0668E1]
                  group-hover:opacity-100
                "
              />
            </div>

            <span className="text-[clamp(11px,calc(16/var(--width)*100vw),17.5px)] font-medium">{role.role}</span>
          </button>
        ) : (
          <Link
            href={role.url}
            target="_blank"
            className={`cursor-pointer
              group
              flex
              flex-1
              min-w-0
              flex-col
              items-start
              gap-xs
              rounded-md
              border
              border-[#DEEDFF]
              p-[clamp(6px,calc(13/1920*100vw),13px)]
              shadow-mobile-small md:shadow-web-small
              transition-all
              duration-300
              hover:border-[#0668E1]
              hover:text-[#0668E1]
            `}
          >
            <div className="flex w-full items-center justify-between">
              <img
                src={role.img}
                alt={role.role}
                className="size-iconsize-sm scale-110"
              />

              <BsArrowUpRightCircleFill
                className="
                  size-iconsize-sm
                  scale-85
                  opacity-0
                  text-[#0668E1]
                  group-hover:opacity-100
                "
              />
            </div>

            <span className="text-[clamp(11px,calc(16/var(--width)*100vw),17.5px)] font-medium">{role.role}</span>
          </Link>
        )}

        {index < mobileAcrossRoles.length - 1 && (
          <PiArrowsLeftRightBold className="size-[clamp(14px,3.5vw,20px)] shrink-0 my-sm font-medium text-[#B2D0F6]" />
        )}
      </React.Fragment>
    ))}
  </div>

  {/* Desktop */}
  <div className="hidden md:flex items-center gap-xs md:gap-sm">
    {acrossRoles.map((role, index) => (
      <React.Fragment key={role.role}>
        <Link
          href={role.url}
          target="_blank"
          className={`cursor-pointer
            group
            flex
            flex-col
            items-start
            gap-xs
            rounded-md
            border
            border-[#DEEDFF]
            p-sm
            shadow-mobile-small md:shadow-web-small
            transition-all
            duration-300
            hover:border-[#0668E1]
            hover:text-[#0668E1]
          `}
        >
          <div className="flex w-full items-center justify-between">
            <img
              src={role.img}
              alt={role.role}
              className="size-iconsize-sm scale-110"
            />

            <BsArrowUpRightCircleFill
              className="
                size-iconsize-sm
                scale-85
                opacity-0
                text-[#0668E1]
                group-hover:opacity-100
              "
            />
          </div>

          <span className="text-xl font-medium">{role.role}</span>
        </Link>

        {index < acrossRoles.length - 1 && (
          <PiArrowsLeftRightBold className="size-iconsize-sm my-sm font-medium text-[#B2D0F6]" />
        )}
      </React.Fragment>
    ))}
  </div>
</div>
        </div>

        <p className="mb-sm text-base font-medium">
          Hiring outcomes depend on how decisions remain connected across
          participants.
        </p>

        <p className="text-base font-medium">
          Maintaining visibility, continuity, and coordination creates Alignment
          Across.
        </p>
      </div>
    </div>
  );
}
