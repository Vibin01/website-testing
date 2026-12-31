"use client";

import { usePathname } from "next/navigation";
import { FaInstagram, FaYoutube, FaMediumM } from "react-icons/fa";
import { ImLinkedin2 } from "react-icons/im";
import Image from "next/image";
import Link from "next/link";

const ROLE_LINKS = [
  { label: "Candidate Alignment", href: "/candidate-alignment-system" },
  { label: "Recruiter Alignment", href: "/recruiter-alignment-system" },
  { label: "Employer Alignment", href: "/employer-alignment-system" },
];

const INFO_LINKS = [
  { label: "About us", href: "/about-us", external: false },
  { label: "Terms & Conditions", href: "/terms-and-condition", external: true },
  { label: "Privacy Policy", href: "/privacy-policy", external: true },
];

const SOCIAL_LINKS = [
  {
    label: "Connect EC on LinkedIn",
    href: "https://www.linkedin.com/company/connect-ec-app/about/",
    Icon: ImLinkedin2,
  },
  {
    label: "Connect EC Blog on Medium",
    href: "https://connectec.blog",
    Icon: FaMediumM,
  },
  {
    label: "Connect EC on YouTube",
    href: "https://www.youtube.com/@TeamConnectEC",
    Icon: FaYoutube,
  },
  {
    label: "Connect EC on Instagram",
    href: "https://www.instagram.com/team_connect_ec/?hl=en",
    Icon: FaInstagram,
  },
];

export default function FooterClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAuthPage =
    pathname.includes("login") ||
    pathname.includes("register") ||
    pathname.includes("reset-password") ||
    pathname.includes("forgot-password") ||
    pathname.includes("otp-verify") ||
    pathname.includes("account-verify");

  if (isAuthPage) return null;

  return (
    <footer className="footer-bg no-print w-full overflow-x-hidden py-[clamp(36px,calc(60/1920*100vw),60px)] text-white">
      <div className="mx-auto w-full max-w-[1900px] min-[1900px]:px-[60px]">
        <div className="px-[16px] md:px-[clamp(64px,calc(168/1920*100vw),168px)]">
          {/* Top 4-Column Row */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_0.85fr_1.35fr] lg:gap-10">
            {/* Column 1: Brand */}
            <div>
              <Link href="/" aria-label="Connect EC Homepage" className="inline-block">
                <Image
                  src="/Connect_EC_Logo-white.svg"
                  alt="Connect EC Logo"
                  width={220}
                  height={44}
                  className="h-auto w-auto max-w-[240px] cursor-pointer"
                  style={{ height: "auto" }}
                />
              </Link>

              <div className="mt-5 space-y-1.5 text-xl font-medium leading-relaxed text-white/95">
                <p className="text-xl font-medium">The Hiring Alignment System™</p>
                <p className="text-xl font-medium">
                  Alignment Preserves Hiring Continuity.
                </p>
                <p className="text-xl font-medium">
                  A product of{" "}
                  <Link
                    href="https://primethic.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Primethic Private Limited.
                  </Link>
                </p>
              </div>
            </div>

            {/* Column 2: Explore by role */}
            <div className="lg:pt-5">
              <h3 className="text-xl font-bold text-white">Explore by role</h3>
              <ul className="mt-4 space-y-2.5 text-xl font-medium text-white/95">
                {ROLE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-opacity hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Information */}
            <div className="lg:pt-5">
              <h3 className="text-xl font-bold text-white">Information</h3>
              <ul className="mt-4 space-y-2.5 text-xl font-medium text-white/95">
                {INFO_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="transition-opacity hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact us */}
            <div className="lg:pt-5">
              <h3 className="text-xl font-bold text-white">Contact us</h3>
              <p className="mt-4 text-xl font-medium text-white/95">
                Email :{" "}
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@connectec.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  hello@connectec.app
                </a>
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.primethic.connectec"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Connect EC App on Google Play"
                  className="shrink-0"
                >
                  <Image
                    src="/googleplay.svg"
                    alt="Get it on Google Play"
                    loading="lazy"
                    width={156}
                    height={46}
                    className="h-[42px] w-auto"
                    style={{ width: "auto" }}
                  />
                </Link>

                <div className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-9 items-center justify-center rounded-full bg-white/15 text-base text-white transition-colors hover:bg-white/25"
                    >
                      <Icon aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Divider */}
          <hr className="mt-[clamp(24px,calc(36/1920*100vw),36px)] mb-3 border-t border-white/55" />

          {/* Bottom Copyright & Legal */}
          <div className="text-left text-lg font-medium leading-relaxed text-white/90">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <p className="text-lg font-medium">
                <Link
                  href="https://primethic.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  © {new Date().getFullYear()} Primethic Private Limited.
                </Link>
              </p>
              {children && (
                <div className="text-sm text-white/85 sm:text-right">
                  {children}
                </div>
              )}
            </div>
            <p className="mt-1 text-lg font-medium">
              Alignment Continuity, the Theory of Alignment Continuity and the
              proprietary Alignment Architecture are developed by Primethic
              Private Limited. The associated materials are protected.
            </p>
            <p className="text-lg font-medium">
              Unauthorized reproduction, adaptation, distribution or commercial
              exploitation is prohibited.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
