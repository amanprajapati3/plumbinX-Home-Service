"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaAward, FaClock, FaDollarSign, FaWrench } from "react-icons/fa";
import {
  site,
  type HomeServiceWhyChooseUsData,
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
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function renderFeatureIcon(icon: string) {
  switch (icon) {
    case "award":
      return <FaAward aria-hidden="true" className="text-2xl text-[#191932]" />;
    case "clock":
      return <FaClock aria-hidden="true" className="text-2xl text-[#191932]" />;
    case "dollar":
      return (
        <FaDollarSign aria-hidden="true" className="text-2xl text-[#191932]" />
      );
    case "wrench":
    default:
      return (
        <FaWrench aria-hidden="true" className="text-2xl text-[#191932]" />
      );
  }
}

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function WhyChooseUsPage({
  data,
  className = "",
}: SectionProps<HomeServiceWhyChooseUsData>) {
  const content = data ?? site.whyChooseUs;
  const { breadcrumb, features, media } = content;
  const { ref, inView } = useInView<HTMLElement>();

  const reveal = (delay: number, from = "translate-y-8") => ({
    className: `transition-all duration-700 ease-out ${
      inView ? "translate-x-0 translate-y-0 opacity-100" : `${from} opacity-0`
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <main className={`bg-white text-[#191932] ${className}`}>
      <section ref={ref} className="pt-8 md:pt-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="grid  gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Heading, Copy & 2x2 Feature Cards */}
            <div
              className={`${reveal(0, "-translate-x-8").className} lg:col-span-6`}
              style={reveal(0, "-translate-x-8").style}
            >
              <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
                {renderSiteIcon("shrink-0")}
                <span>{content.eyebrow}</span>
                <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
              </p>

              <h2 className="max-w-[420px] text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[40px]">
                {content.title.normal}{" "}
                <span>{content.title.highlighted}</span>
              </h2>

              <p className="mt-2 max-w-[500px] text-base leading-relaxed text-[#191932]">
                {content.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {features.map((item, idx) => {
                  return (
                    <div
                      key={item.id}
                      className="group cursor-pointer    rounded-2xl border border-[#191932]/10 bg-white p-5 text-[#191932] shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-[#191932] hover:bg-[#191932] hover:shadow-xl"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#c8f321] transition-all duration-500 group-hover:bg-white">
                        {renderFeatureIcon(item.icon)}
                      </span>

                      <h3 className="mt-4 text-base font-bold text-[#191932] transition-colors duration-500 group-hover:text-white">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#191932] transition-colors duration-500 group-hover:text-white/80 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Framed Main Photo + Overlapping Cards */}
            <div
              className={`${reveal(200, "translate-x-8").className} relative mx-auto w-full max-w-[520px] pb-10 pr-2 sm:pb-12 sm:pr-5 lg:col-span-6 lg:max-w-none`}
              style={reveal(200, "translate-x-8").style}
            >
              {/* Lime Offset Accent Frame */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 right-0 top-6 rounded-3xl bg-[#c8f321]"
              />

              {/* Main Photo Container */}
              <div className="group relative aspect-[4/4.3] w-full overflow-hidden rounded-3xl bg-[#f6f7f9] shadow-sm">
                <Image
                  src={media.mainImage}
                  alt={media.mainImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Top-Right Wrench Badge */}
                <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#191932] text-[#c8f321] shadow-md">
                  <FaWrench aria-hidden="true" className="text-sm" />
                </span>
              </div>

              {/* Bottom-Left Secondary Portrait Card */}
              <div className="absolute bottom-2 left-0 z-10 aspect-[4/3] w-36 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg sm:w-44">
                <Image
                  src={media.secondaryImage}
                  alt={media.secondaryImageAlt}
                  fill
                  sizes="176px"
                  className="object-cover object-top"
                />
              </div>

              {/* Bottom-Right Dark Experience Card */}
              <div className="relative z-10 -mt-12 ml-auto w-fit rounded-2xl bg-[#191932] px-6 py-4 text-white shadow-xl sm:-mt-14 sm:px-7 sm:py-5">
                <p className="text-3xl font-bold leading-none text-[#c8f321] sm:text-4xl">
                  {media.badgeValue}
                </p>
                <p className="mt-1.5 max-w-[150px] text-xs font-medium leading-snug text-white/90">
                  {media.badgeLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
