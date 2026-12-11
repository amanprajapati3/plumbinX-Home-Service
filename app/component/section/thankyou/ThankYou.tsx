"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaPhoneAlt, FaWrench } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import {
  site,
  type HomeServiceThankYouData,
  type SectionProps,
} from "@/data";

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function ThankYouPage({
  data,
  className = "",
}: SectionProps<HomeServiceThankYouData>) {
  const content = data ?? site.thankYou;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main
      className={`relative overflow-hidden pt-14 bg-blue-200 ${className}`}
    >
      {/* Animated Background */}
      <section className="relative mx-auto flex min-h-[72vh] max-w-[1320px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        {/* Success Badge */}
        <div
          className={`relative mb-8 transition-all duration-700 ease-out ${
            mounted ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#c8f321]/40" />
          <span className="absolute -inset-3 rounded-full border border-[#c8f321]/50" />
          <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#c8f321] shadow-[0_18px_45px_rgba(200,243,33,0.55)]">
            <svg viewBox="0 0 52 52" className="h-12 w-12" fill="none">
              <path
                d="M14 27 L23 36 L38 18"
                stroke="#191932"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 48,
                  strokeDashoffset: mounted ? 0 : 48,
                  transition: "stroke-dashoffset 650ms ease 350ms",
                }}
              />
            </svg>
          </span>
        </div>

        {/* Eyebrow */}
        <p
          className={`mb-2 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61] transition-all duration-700 ease-out ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          <FaWrench aria-hidden="true" className="shrink-0" />
          <span>{content.eyebrow}</span>
          <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
        </p>

        {/* Title */}
        <h1
          className={`mx-auto max-w-[640px] text-[34px] font-medium leading-[1.15] text-[#191932] transition-all duration-700 ease-out sm:text-4xl lg:text-5xl ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "240ms" }}
        >
          {content.title.normal} <span>{content.title.highlighted}</span>
        </h1>

        {/* Description */}
        <p
          className={`mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#191932]/70 transition-all duration-700 ease-out ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "320ms" }}
        >
          {content.description}
        </p>

        {/* Phone Note */}
        <div
          className={`mt-6 flex flex-col items-center gap-2 text-sm text-[#191932]/70 transition-all duration-700 ease-out sm:flex-row sm:gap-3 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <span>{content.note}</span>
          <a
            href={content.phoneHref}
            className="inline-flex items-center gap-2 font-semibold text-[#191932] transition-colors hover:text-[#6a8a00]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c8f321]">
              <FaPhoneAlt aria-hidden="true" className="text-xs" />
            </span>
            {content.phoneLabel}
          </a>
        </div>

        {/* Actions */}
        <div
          className={`mt-10 flex flex-col items-center gap-3 transition-all duration-700 ease-out sm:flex-row ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "480ms" }}
        >
          {content.actions.map((action) => {
            const isPrimary = action.variant === "primary";
            return (
              <Link
                key={action.label}
                href={action.href}
                className={`group inline-flex items-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  isPrimary
                    ? "bg-[#c8f321] text-[#191932] hover:bg-[#b7e216] hover:shadow-[0_10px_24px_rgba(200,243,33,0.4)]"
                    : "border border-[#191932]/20 text-[#191932] hover:border-[#191932] hover:bg-[#191932] hover:text-white"
                }`}
              >
                <span>{action.label}</span>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
