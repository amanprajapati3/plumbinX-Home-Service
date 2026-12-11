"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaPhoneAlt, FaWrench } from "react-icons/fa";
import { FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";
import {
  site,
  type HomeServiceFaqData,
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

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function FaqPage({
  data,
  className = "",
}: SectionProps<HomeServiceFaqData>) {
  const content = data ?? site.faq;
  const { breadcrumb, media, items } = content;
  const { ref, inView } = useInView<HTMLElement>();

  const initialOpen =
    typeof content.defaultOpenIndex === "number" &&
    content.defaultOpenIndex >= 0 &&
    content.defaultOpenIndex < items.length
      ? content.defaultOpenIndex
      : 0;

  const [openIndex, setOpenIndex] = useState<number | null>(initialOpen);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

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
          {/* Centered Section Header */}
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

          {/* Split Layout: Left Image + Callout Card, Right Accordion */}
          <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column */}
            <div
              className={`${reveal(160, "-translate-x-8").className} relative mx-auto w-full max-w-[480px] pb-8 pr-2 sm:pb-10 sm:pr-4 lg:col-span-5 lg:max-w-none`}
              style={reveal(160, "-translate-x-8").style}
            >
              {/* Lime Offset Accent Frame */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-3 right-0 top-5 rounded-3xl bg-[#c8f321]"
              />

              {/* Technician Photo */}
              <div className="group relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl bg-[#f6f7f9] shadow-sm">
                <Image
                  src={media.image}
                  alt={media.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlapping Dark Support Card */}
              <div className="relative z-10 -mt-14 ml-auto mr-2 max-w-[330px] rounded-2xl bg-[#191932] p-5 text-white shadow-xl sm:-mt-16 sm:mr-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c8f321] text-[#191932]">
                    <FaPhoneAlt aria-hidden="true" className="text-sm" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug text-white">
                      {media.calloutTitle}
                    </p>
                    <p className="text-xs text-white/70">
                      {media.calloutSubtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <a
                    href={media.phoneHref}
                    className="text-base font-bold tracking-wide text-[#c8f321] transition-opacity hover:opacity-90 sm:text-lg"
                  >
                    {media.phoneLabel}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Accordion Stack */}
            <div
              className={`${reveal(240, "translate-x-8").className} flex flex-col gap-3.5 lg:col-span-7`}
              style={reveal(240, "translate-x-8").style}
            >
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                      isOpen
                        ? "border-2 border-[#c8f321] bg-white shadow-md"
                        : "border border-[#191932]/10 bg-[#f8faf3] hover:border-[#c8f321]/70"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(idx)}
                      className="flex w-full items-center cursor-pointer justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-base font-bold text-[#191932] sm:text-lg">
                        {item.question}
                      </span>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#191932] text-[#c8f321]"
                            : "bg-[#c8f321] text-[#191932]"
                        }`}
                      >
                        {isOpen ? (
                          <FiMinus aria-hidden="true" className="text-lg" />
                        ) : (
                          <FiPlus aria-hidden="true" className="text-lg" />
                        )}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 pt-0 text-sm leading-relaxed text-[#191932] sm:px-6 sm:pb-6 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}