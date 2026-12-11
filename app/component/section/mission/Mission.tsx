"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  FaAward,
  FaCheck,
  FaClock,
  FaCompass,
  FaEye,
  FaShieldAlt,
  FaWrench,
} from "react-icons/fa";
import {
  site,
  type HomeServiceMissionVisionData,
  type SectionProps,
} from "@/data";

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function renderCardIcon(icon: string) {
  switch (icon) {
    case "eye":
      return <FaEye aria-hidden="true" className="text-4xl text-[#191932]" />;
    case "compass":
    default:
      return <FaCompass aria-hidden="true" className="text-4xl text-[#191932]" />;
  }
}

function renderValueIcon(icon: string) {
  switch (icon) {
    case "clock":
      return <FaClock aria-hidden="true" className="text-lg text-[#191932]" />;
    case "award":
      return <FaAward aria-hidden="true" className="text-lg text-[#191932]" />;
    case "shield":
    default:
      return <FaShieldAlt aria-hidden="true" className="text-lg text-[#191932]" />;
  }
}

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function MissionVisionPage({
  data,
  className = "",
}: SectionProps<HomeServiceMissionVisionData>) {
  const content = data ?? site.missionVision;
  const { breadcrumb, cards, coreValues } = content;
  const { ref, inView } = useInView<HTMLElement>();

  const reveal = (delay: number, from = "translate-y-8") => ({
    className: `transition-all duration-700 ease-out ${
      inView ? "translate-x-0 translate-y-0 opacity-100" : `${from} opacity-0`
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <main className={`bg-white text-[#191932] ${className}`}>

      <section ref={ref} className="py-8 md:py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          {/* Section Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
              <FaWrench aria-hidden="true" className="shrink-0" />
              <span>{content.eyebrow}</span>
              <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
            </p>

            <h2
              className={`${reveal(0).className} mx-auto max-w-[420px] text-center text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[40px]`}
              style={reveal(0).style}
            >
              {content.title.normal}{" "}
              <span>{content.title.highlighted}</span>
            </h2>

            <p
              className={`${reveal(100).className} mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#191932]`}
              style={reveal(100).style}
            >
              {content.subtitle}
            </p>
          </div>

          {/* 2-Column Mission & Vision Cards */}
          <div className="mt-8 grid gap-6 lg:mt-12 md:grid-cols-2 lg:gap-8">
            {cards.map((card, idx) => {
              const isDark = card.theme === "dark";
              return (
                <div
                  key={card.id}
                  style={{ transitionDelay: `${160 + idx * 120}ms` }}
                  className={`${reveal(160 + idx * 120).className} group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 sm:p-9 ${
                    isDark
                      ? "bg-[#191932] text-white"
                      : "border border-[#c8f321]/50 bg-[#f6f9e8] text-[#191932]"
                  }`}
                >
                  <div>
                    {/* Top Row: Lime Icon + Eyebrow + Large Index Number */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#c8f321] shadow-sm">
                          {renderCardIcon(card.icon)}
                        </span>
                        <span
                          className={`text-xs font-bold uppercase tracking-[0.14em] ${
                            isDark ? "text-[#c8f321]" : "text-[#191932]/80"
                          }`}
                        >
                          {card.eyebrow}
                        </span>
                      </div>

                      <span
                        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
                          isDark ? "text-white" : "text-[#191932]"
                        }`}
                      >
                        {card.number}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3
                      className={`mt-6 text-2xl font-bold leading-snug tracking-tight sm:text-[26px] ${
                        isDark ? "text-white" : "text-[#191932]"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isDark ? "text-white/75" : "text-[#191932]/75"
                      }`}
                    >
                      {card.description}
                    </p>

                    {/* Divider & Bullet Checklist */}
                    <div
                      className={`mt-6 border-t pt-5 ${
                        isDark ? "border-white/10" : "border-[#191932]/10"
                      }`}
                    >
                      <ul className="space-y-3">
                        {card.points.map((point, pIdx) => (
                          <li
                            key={`${card.id}-point-${pIdx}`}
                            className="flex items-start gap-3 text-sm"
                          >
                            <span className="mt- flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c8f321] text-[16px] text-[#191932]">
                              <FaCheck aria-hidden="true" />
                            </span>
                            <span
                              className={
                                isDark ? "text-white/90 pt-2" : "text-[#191932]/85 pt-2"
                              }
                            >
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Lime Accent Bar */}
                  <span
                    aria-hidden="true"
                    className="mt-7 block h-1.5 w-24 rounded-full bg-[#c8f321]"
                  />
                </div>
              );
            })}
          </div>

          {/* Bottom Core Values Banner (Integrity, Reliability, Care) */}
          <div
            style={{ transitionDelay: "360ms" }}
            className={`${reveal(360).className} relative mt-8 overflow-hidden rounded-3xl bg-[#191932] text-white shadow-sm`}
          >
            {coreValues.image ? (
              <Image
                src={coreValues.image}
                alt={coreValues.imageAlt}
                fill
                sizes="100vw"
                className="pointer-events-none object-cover object-center opacity-30"
              />
            ) : null}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#191932]/75"
            />

            <div className="relative z-10 grid gap-7 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-3 lg:gap-8">
              {coreValues.items.map((item, vIdx) => (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between ${
                    vIdx > 0
                      ? "border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c8f321]">
                      {renderValueIcon(item.icon)}
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <span
              aria-hidden="true"
              className="relative z-10 ml-6 block h-1.5 w-28 rounded-t-full bg-[#c8f321] sm:ml-9"
            />
          </div>
        </div>
      </section>
    </main>
  );
}