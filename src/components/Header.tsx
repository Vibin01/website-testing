"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";

const SolutionsDropdown = dynamic(() => import("./SolutionsDropdown"));
const MobileMenu = dynamic(() => import("./MobileMenu"));

const navItems = [
  { name: "Home", link: "/" },
  { name: "Employers", link: "/employer-alignment-system" },
  { name: "Recruiters", link: "/recruiter-alignment-system" },
  { name: "Candidates", link: "/candidate-alignment-system" },
  { name: "Solutions", link: "#solutions" },
  { name: "Resources", link: "/resources" },
  { name: "Pricing", link: "/hiring-platform-pricing" },
];

const accessOptions = [
  {
    label: "Employer",
    subtitle: "Start your free employer workspace",
    href: "https://employer.connectec.app/register",
  },
  {
    label: "Recruiter",
    subtitle: "Get the free Connect EC app",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
  {
    label: "Candidate",
    subtitle: "Get the free Connect EC app",
    href: "https://play.google.com/store/apps/details?id=com.primethic.connectec",
  },
];

export const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSolutions, setShowSolutions] = useState(false);
  const [showAccess, setShowAccess] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  const lastScrollY = useRef(0);
  const solutionsTimer = useRef<NodeJS.Timeout | null>(null);
  const accessTimer = useRef<NodeJS.Timeout | null>(null);

  const openSolutions = () => {
    if (solutionsTimer.current) clearTimeout(solutionsTimer.current);
    setShowAccess(false);
    setShowSolutions(true);
  };

  const scheduleCloseSolutions = () => {
    solutionsTimer.current = setTimeout(() => {
      setShowSolutions(false);
    }, 180);
  };

  const openAccess = () => {
    if (accessTimer.current) clearTimeout(accessTimer.current);
    setShowSolutions(false);
    setShowAccess(true);
  };

  const scheduleCloseAccess = () => {
    accessTimer.current = setTimeout(() => {
      setShowAccess(false);
    }, 180);
  };

  const closeAll = () => {
    setShowSolutions(false);
    setShowAccess(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowSolutions(false);
        setShowAccess(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (solutionsTimer.current) clearTimeout(solutionsTimer.current);
      if (accessTimer.current) clearTimeout(accessTimer.current);
    };
  }, []);

  useEffect(() => {
    setShowSolutions(false);
    setShowAccess(false);
    setShowHeader(true);
  }, [pathname]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY <= 80) {
        setShowHeader(true);
        lastScrollY.current = currentY;
        return;
      }

      const diff = currentY - lastScrollY.current;
      if (Math.abs(diff) < 6) return;

      if (diff < 0) {
        setShowHeader(true);
      } else {
        setShowHeader(false);
        setShowSolutions(false);
        setShowAccess(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hideNavLinks =
    pathname.includes("login") ||
    pathname.includes("register") ||
    pathname.includes("reset-password") ||
    pathname.includes("forgot-password") ||
    pathname.includes("account-verify");

  return (
    <>
      <div
        aria-hidden="true"
        className="no-print h-[72px] w-full lg:h-[76px]"
      />
      <header
        id="ce-site-header"
        className={`no-print fixed left-0 right-0 top-0 z-[1000] w-full border-b border-[#DEEDFF] bg-white/95 shadow-[0_2px_18px_rgba(6,104,225,0.06)] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          showHeader || showSolutions || showAccess || isMenuOpen
            ? "translate-y-0"
            : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex min-h-[72px] w-full max-w-[1900px] items-center justify-between gap-6 px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)] lg:min-h-[76px] min-[1900px]:px-[60px]">
          <Link
            href="/"
            aria-label="Connect EC home"
            className="shrink-0 whitespace-nowrap"
          >
            <Image
              src="/Connect_EC_Logo.svg"
              alt="Connect EC Logo"
              width={220}
              height={44}
              loading="eager"
              priority
              className="h-auto w-[clamp(132px,34vw,180px)] cursor-pointer object-contain lg:w-[clamp(160px,13vw,210px)]"
              style={{ height: "auto" }}
            />
          </Link>

          {!hideNavLinks && (
            <>
              <nav
                aria-label="Main navigation"
                className="ml-auto hidden items-center justify-center gap-[clamp(12px,1.5vw,26px)] lg:flex"
              >
                {navItems.map((item) => {
                  const isActive =
                    item.name === "Home"
                      ? pathname === "/" || pathname.startsWith("/home")
                      : item.name === "Solutions"
                        ? pathname.includes("/solutions")
                        : pathname.startsWith(item.link);

                  if (item.name === "Solutions") {
                    return (
                      <div
                        key={item.name}
                        className="relative"
                        onMouseEnter={openSolutions}
                        onMouseLeave={scheduleCloseSolutions}
                      >
                        <button
                          type="button"
                          id="ce-solutions-trigger"
                          aria-controls="ce-solutions-menu"
                          aria-expanded={showSolutions}
                          aria-haspopup="true"
                          onClick={() => {
                            setShowAccess(false);
                            setShowSolutions((prev) => !prev);
                          }}
                          className={`flex cursor-pointer items-center gap-1 whitespace-nowrap py-3 text-xl font-semibold leading-snug transition-colors ${
                            showSolutions || isActive
                              ? "text-[#0668E1]"
                              : "text-[#303030] hover:text-[#0668E1]"
                          }`}
                        >
                          <span>Solutions</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`size-4 transition-transform duration-200 ${
                              showSolutions ? "rotate-180 text-[#0668E1]" : ""
                            }`}
                          />
                        </button>

                        {showSolutions && (
                          <div
                            onMouseEnter={openSolutions}
                            onMouseLeave={scheduleCloseSolutions}
                          >
                            <SolutionsDropdown
                              onClose={() => setShowSolutions(false)}
                            />
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.name}
                      href={item.link}
                      aria-current={isActive ? "page" : undefined}
                      className={`whitespace-nowrap py-3 text-xl font-semibold leading-snug transition-colors ${
                        isActive
                          ? "text-[#0668E1]"
                          : "text-[#303030] hover:text-[#0668E1]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3">
                {/* Get Started Free CTA + Access Dropdown */}
                <div
                  className="relative hidden lg:block"
                  onMouseEnter={openAccess}
                  onMouseLeave={scheduleCloseAccess}
                >
                  <button
                    type="button"
                    id="ce-access-trigger"
                    aria-controls="ce-access-menu"
                    aria-expanded={showAccess}
                    onClick={() => {
                      setShowSolutions(false);
                      setShowAccess((prev) => !prev);
                    }}
                    className="cursor-pointer whitespace-nowrap rounded-sm bg-[#0668E1] px-4.5 py-2.5 text-xl font-bold leading-none text-white transition-[background-color,box-shadow] hover:bg-[#0559bd] hover:shadow-[0_8px_25px_rgba(0,117,255,0.35)]"
                  >
                    Get Started Free
                  </button>

                  {showAccess && (
                    <div
                      id="ce-access-menu"
                      onMouseEnter={openAccess}
                      onMouseLeave={scheduleCloseAccess}
                      className="absolute right-0 top-[calc(100%+10px)] z-[10003] w-[340px] max-w-[calc(100vw-32px)] rounded-md border border-[#B2D0F6] bg-white p-4.5 shadow-web-medium"
                    >
                      <h2 className="exo-2 text-h6 font-extrabold text-[#1B1C17]">
                        Choose your access
                      </h2>
                      <p className="mt-1 mb-3 text-lg font-medium text-[#525252]">
                        Connect to the workspace or app that fits your role.
                      </p>
                      <div className="space-y-2">
                        {accessOptions.map((opt) => (
                          <Link
                            key={opt.label}
                            href={opt.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setShowAccess(false)}
                            className="flex items-center justify-between gap-2 rounded-sm border border-[#DEEDFF] bg-white px-3 py-2.5 text-[#1B1C17] transition-colors hover:border-[#B2D0F6] hover:bg-[#EEF6FF] hover:text-[#0668E1]"
                          >
                            <span>
                              <span className="block text-lg font-bold leading-snug">
                                {opt.label}
                              </span>
                              <small className="block text-sm font-medium text-[#525252]">
                                {opt.subtitle}
                              </small>
                            </span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 shrink-0 text-[#0668E1]"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <MobileMenu
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                />
              </div>
            </>
          )}
        </div>
      </header>

      {(showSolutions || showAccess) && (
        <div
          id="ce-nav-scrim"
          aria-hidden="true"
          onClick={closeAll}
          className="fixed inset-x-0 bottom-0 top-[76px] z-[999] hidden bg-[#081628]/20 lg:block"
        />
      )}
    </>
  );
};
