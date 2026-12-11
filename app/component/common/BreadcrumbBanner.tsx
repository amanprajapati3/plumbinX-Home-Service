"use client";

import Image from "next/image";
import Link from "next/link";
import { FaWrench } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import { site } from "@/data";

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export interface BreadcrumbTitle {
  normal: string;
  highlighted: string;
}

export interface BreadcrumbHome {
  label: string;
  href: string;
}

export interface BreadcrumbBannerProps {
  title: BreadcrumbTitle | string;
  current: string;
  home: BreadcrumbHome;
  parent?: BreadcrumbHome;
  image?: string;
  className?: string;
}

function normalizeTitle(title: BreadcrumbTitle | string): BreadcrumbTitle {
  if (typeof title === "string") {
    const parts = title.trim().split(/\s+/);
    if (parts.length <= 1) {
      return { normal: "", highlighted: title };
    }
    const highlighted = parts.pop() ?? "";
    return { normal: parts.join(" "), highlighted };
  }
  return title;
}

export default function BreadcrumbBanner({
  title,
  current,
  home,
  parent,
  image,
  className = "",
}: BreadcrumbBannerProps) {
  const resolvedTitle = normalizeTitle(title);

  return (
    <section
      aria-label="Breadcrumb"
      className={`relative overflow-hidden bg-[#191932] py-32 text-white sm:py-36 lg:py-40 ${className}`}
    >
      {/* Background Photo */}
      {image ? (
        <Image
          src={image}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-45"
        />
      ) : null}

      {/* Dark Navy Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#191932]/85 via-[#191932]/75 to-[#191932]/90"
      />

      {/* Dot Matrix Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.35) 1.25px, transparent 1.25px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top-Right Lime Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c8f321]/30 blur-[110px] sm:h-96 sm:w-96"
      />

      {/* Centered Content */}
      <div className="relative z-10 mx-auto flex max-w-[1320px] flex-col items-center px-4 text-center sm:px-6">
        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
          {resolvedTitle.normal ? <span>{resolvedTitle.normal} </span> : null}
          <span className="inline-block text-[#c8f321]">
            {resolvedTitle.highlighted}
          </span>
        </h1>

        {/* Zigzag Lime Accent Under Highlighted Word */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 10"
          className="mt-2 h-2.5 w-28 text-[#c8f321]"
          fill="none"
        >
          <path
            d="M2 7L22 2L42 7L62 2L82 7L102 2L118 6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Pill Breadcrumb */}
        <nav
          aria-label="Breadcrumb trail"
          className="mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#191932]/70 px-5 py-2 text-xs font-medium backdrop-blur-md sm:text-sm"
        >
          {renderSiteIcon("shrink-0 text-xl text-[#c8f321]")}
          <Link
            href={home.href}
            className="text-white/85 text-base transition-colors hover:text-white"
          >
            {home.label}
          </Link>
          <FiChevronRight
            aria-hidden="true"
            className="shrink-0 text-white/50"
          />
          {parent ? (
            <>
              <Link
                href={parent.href}
                className="text-base text-white/85 transition-colors hover:text-white"
              >
                {parent.label}
              </Link>
              <FiChevronRight
                aria-hidden="true"
                className="shrink-0 text-white/50"
              />
            </>
          ) : null}
          <span className="max-w-[70vw] break-words text-center text-base font-semibold text-[#c8f321] sm:max-w-[36rem]">
            {current}
          </span>
        </nav>
      </div>
    </section>
  );
}