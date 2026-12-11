
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaWrench } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import {
  site,
  type HomeServiceHowWeWorkData,
  type SectionProps,
} from "@/data";

function useInView<T extends HTMLElement>(threshold = 0.2) {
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

const siteIconMap: Record<string, typeof FaWrench> = {
  wrench: FaWrench,
};

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;

  return <Icon aria-hidden="true" className={className} />;
}

export default function HowWeWork({
  data,
  className = "",
}: SectionProps<HomeServiceHowWeWorkData>) {
  const content = data ?? site.howWeWork;
  const { ref, inView } = useInView<HTMLElement>();

  const reveal = (delay: number, from = "translate-y-10") => ({
    className: `transition-all duration-700 ease-out ${
      inView
        ? "translate-x-0 translate-y-0 opacity-100"
        : `${from} opacity-0`
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section
      ref={ref}
      className={`relative overflow-x-clip bg-white py-12 md:py-16 ${className}`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid items-stretch gap-x-8 gap-y-10 lg:grid-cols-[1.05fr_1.15fr_1fr]">

          {/* Left: heading, card, button */}
          <div
            className={`${
              reveal(0, "-translate-x-10").className
            } flex flex-col justify-between gap-7`}
            style={reveal(0, "-translate-x-10").style}
          >
            <div>
              <p className="mb-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#083f61]">
                {renderSiteIcon("shrink-0")}
                <span>{content.eyebrow}</span>
                <FaWrench
                  aria-hidden="true"
                  className="shrink-0 -scale-x-100"
                />
              </p>

              <h2 className="max-w-[440px] text-[36px] font-semibold leading-[1.12] tracking-tight text-[#191932] sm:text-[42px] lg:text-[46px]">
                {content.title.normal}{" "}
                <span className="inline-block rounded-md px-1.5 text-[#191932]">
                  {content.title.highlighted}
                </span>
              </h2>

              <p className="mt-5 max-w-[420px] text-base leading-relaxed text-[#191932]">
                {content.desc}
              </p>
            </div>

            <div className="group flex items-center gap-4 rounded-2xl border border-[#191932]/10 bg-[#f8f9fb] p-3.5 transition-all duration-300 hover:border-[#c8f321] hover:bg-white hover:shadow-sm">
              <div className="relative h-[68px] w-[104px] shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={content.highlightCard.image}
                  alt=""
                  fill
                  sizes="104px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <p className="text-sm font-semibold leading-snug text-[#191932]">
                {content.highlightCard.text}
              </p>
            </div>

            <div className="flex items-center">
              <Link
                href={content.button.href}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-6 py-3 text-base font-semibold text-[#191932] transition-colors duration-300 hover:bg-[#b7e216]"
              >
                <span>{content.button.label}</span>

                <FiArrowRight
                  aria-hidden="true"
                  className="text-lg text-[#191932] transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Center: full-height image */}
          <div
            className={`${
              reveal(200).className
            } group relative min-h-[340px] w-full overflow-hidden rounded-3xl lg:h-full lg:min-h-[460px]`}
            style={reveal(200).style}
          >
            <Image
              src={content.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[#c8f321] transition-transform duration-500 group-hover:scale-x-100" />
          </div>

          {/* Right: steps */}
          <div className="flex flex-col justify-between gap-5">
            {content.steps.map((step, i) => (
              <div
                key={step.id}
                className={`${
                  reveal(350 + i * 150, "translate-x-10").className
                } ${
                  i === 1
                    ? "rounded-2xl bg-white p-4 shadow-md ring-1 ring-[#191932]/10 lg:-ml-10 lg:p-5"
                    : "border-t border-[#191932]/15 pt-4"
                } group relative z-10 before:absolute before:-top-px before:left-0 before:h-[2px] before:w-0 before:bg-[#c8f321] before:transition-all before:duration-500 hover:before:w-full`}
                style={reveal(350 + i * 150, "translate-x-10").style}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[#191932] transition-transform duration-300 group-hover:translate-x-1 sm:text-[19px]">
                    {step.title}
                  </h3>

                  <span className="rounded-full bg-[#c8f321]/30 px-2.5 py-0.5 text-xs font-bold text-[#191932] transition-colors duration-300 group-hover:bg-[#c8f321]">
                    {step.number}
                  </span>
                </div>

                <p className="mt-2 max-w-[380px] text-sm leading-relaxed text-[#191932]/85">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
