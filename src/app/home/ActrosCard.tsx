"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { ShowDesktopWarning } from "@/components/common/Toast/ShowDesktopWarning";

const actors = [
  {
    role: "Employer",
    subtitle: "Hiring Strategy",
    image: "/home/icons/hiring-target-icon.svg",
    acrossLink: "https://employer.connectec.app/register"
  },
  {
    role: "Recruiter",
    subtitle: "Talent Acquisition",
    image: "/home/icons/successful-placements-icon.svg",
    acrossLink: "https://play.google.com/store/apps/details?id=com.primethic.connectec"
  },
  {
    role: "Candidate",
    subtitle: "Career Progress",
    image: "/home/icons/right-talent-icon.svg",
    acrossLink: "https://play.google.com/store/apps/details?id=com.primethic.connectec"
  },
];

export default function ActorCards() {
  const showDesktopWarning = () => {
    toast.custom((t) => (
      <ShowDesktopWarning toastId={t} />
    ));
  };

  return (
    <section className="w-full pt-[clamp(20px,calc(40/1920*100vw),40px)] pb-[clamp(16px,calc(36/1920*100vw),36px)] md:pt-[1%] md:pb-[5%] mt-lg md:mt-0">
      <div className="bg-white p-md rounded-md shadow-mobile-medium md:shadow-web-medium">
        <div className="mb-lg text-center">
          <p className="mt-sm mb-xs text-xl font-bold uppercase tracking-wide text-[#0668E1]">
            THREE ACTORS. THREE JOURNEYS.
          </p>

          <h2 className="text-h2 font-extrabold">
            One Hiring Continuity.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-md md:grid-cols-3">

          {actors.map((actor) => (
            <div
              key={actor.role}
              className="
              relative
              flex
              flex-col
              items-center
              rounded-md
              border
              border-[#DEEDFF]
              bg-white
              p-md
              transition-all
              duration-300
              ease-out
              hover:border-[#0668E1]
              hover:shadow-web-medium
            "
            >

              {/* =================================================
                AVATAR
            ================================================= */}

              <div
                className="
                relative
                flex
                size-iconsize-2xl
                scale-110
                md:scale-100
                items-center
                justify-center
                overflow-hidden
                rounded-full
              "
              >
                <Image
                  src={actor.image}
                  alt={actor.role}
                  fill
                  className="object-cover"
                />
              </div>

              {/* =================================================
                ROLE
            ================================================= */}

              <h3
                className="
                mt-md
                text-center
                text-h5
                font-bold
                
              "
              >
                {actor.role}
              </h3>

              {/* =================================================
                SUBTITLE
            ================================================= */}

              <p
                className="
                text-center
                text-xl
                font-bold
                text-[#727272]
              "
              >
                {actor.subtitle}
              </p>

              {/* =================================================
                BUTTONS
            ================================================= */}

              <div className="mt-auto w-full space-y-3 pt-md">

                {/* BEGIN WITHIN */}

                {/* <Link
                href={`/resources/alignment-test/register?mode=single&phase=uncertainty&role=${actor.role.toLowerCase()}`}
                aria-label={`Alignment begins within for ${actor.role}`}
                className="
                group
                  flex
                  h-btn-h
                  w-full
                  items-center
                  justify-center
                  gap-5
                  rounded-md
                  border
                  border-[#B2D0F6]
                  bg-white
                  text-base
                  font-medium
                  text-[#0668E1]
                  transition-all
                  duration-300
                  hover:border-[#0668E1]
                  hover:bg-[#F5F9FF]
                "
              >
                <span>Begins Within</span>


                <ArrowRight
                  className="
                    size-iconsize-sm
                    opacity-0
                    -translate-x-2
                    transition-all
                    duration-300
                    group-hover:translate-x-0
                    group-hover:opacity-100
                  "
                />
              </Link> */}

                {/* CONTINUES ACROSS */}

                {actor.role === "Employer" || actor.role === "Recruiter" ? (
                  <>
                    {/* Mobile: Show Desktop Warning Toast */}
                    <button
                      type="button"
                      onClick={showDesktopWarning}
                      aria-label={`Alignment continues across for ${actor.role}`}
                      className="
                      group
                      flex
                      md:hidden
                      h-btn-h
                      w-full
                      items-center
                      justify-center
                      gap-sm
                      rounded-[clamp(6px,calc(8/1920*100vw),8px)]
                      border
                      border-[#0668E1]
                      bg-[#0668E1]
                      text-base
                      font-medium
                      text-white
                      transition-all
                      duration-300
                      hover:bg-[#005FCC]
                      cursor-pointer
                    "
                    >
                      <span>Explore</span>

                      <ArrowRight
                        className="
                        size-iconsize-sm
                        opacity-0
                        -translate-x-2
                        transition-all
                        duration-300
                        group-hover:translate-x-0
                        group-hover:opacity-100
                      "
                      />
                    </button>

                    {/* Desktop: Standard Link */}
                    <Link
                      href={actor.acrossLink}
                      target="_blank"
                      aria-label={`Alignment continues across for ${actor.role}`}
                      className="
                      group
                      hidden
                      md:flex
                      h-btn-h
                      w-full
                      items-center
                      justify-center
                      gap-sm
                      rounded-md
                      border
                      border-[#0668E1]
                      bg-[#0668E1]
                      text-base
                      font-medium
                      text-white
                      transition-all
                      duration-300
                      hover:bg-[#005FCC]
                    "
                    >
                      <span>Explore</span>

                      <ArrowRight
                        className="
                        size-iconsize-sm
                        opacity-0
                        -translate-x-2
                        transition-all
                        duration-300
                        group-hover:translate-x-0
                        group-hover:opacity-100
                      "
                      />
                    </Link>
                  </>
                ) : (
                  <Link
                    href={actor.acrossLink}
                    target="_blank"
                    aria-label={`Alignment continues across for ${actor.role}`}
                    className="
                    group
                    flex
                    h-btn-h
                    w-full
                    items-center
                    justify-center
                    gap-sm
                    rounded-md
                    border
                    border-[#0668E1]
                    bg-[#0668E1]
                    text-base
                    font-medium
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[#005FCC]
                  "
                  >
                    <span>Explore</span>

                    <ArrowRight
                      className="
                      size-iconsize-sm
                      opacity-0
                      -translate-x-2
                      transition-all
                      duration-300
                      group-hover:translate-x-0
                      group-hover:opacity-100
                    "
                    />
                  </Link>
                )}

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}