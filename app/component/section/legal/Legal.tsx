"use client";

import { useEffect, useRef, useState } from "react";
import { FaWrench } from "react-icons/fa";
import { site, type LegalPageData, type SectionProps } from "@/data";

function useInView<T extends HTMLElement>(threshold = 0.12) {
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

export default function LegalPage({
  data,
  className = "",
}: SectionProps<LegalPageData>) {
  const content = data ?? site.legal.privacy;
  const { points } = content;
  const { ref, inView } = useInView<HTMLElement>();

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
              className={`mx-auto max-w-[520px] text-center text-[34px] font-medium leading-[1.15] text-[#191932] transition-all duration-700 ease-out sm:text-4xl lg:text-[40px] ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {content.title.normal}{" "}
              <span>{content.title.highlighted}</span>
            </h2>

            <p
              className={`mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#191932] transition-all duration-700 ease-out ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              {content.description}
            </p>

            <p
              className={`mt-3 inline-flex items-center gap-2 rounded-full bg-[#f3f6e8] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#083f61] transition-all duration-700 ease-out ${
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: "160ms" }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#c8f321]"
              />
              {content.updated}
            </p>
          </div>

          {/* Points */}
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-12 lg:gap-5">
            {points.map((point, i) => (
              <li
                key={point.id}
                style={{ transitionDelay: `${120 + i * 60}ms` }}
                className={`group relative overflow-hidden rounded-2xl border border-[#191932]/10 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#c8f321] hover:shadow-[0_18px_35px_rgba(25,25,50,0.12)] sm:p-6 ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#c8f321] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3f6e8] text-sm font-extrabold text-[#191932] transition-colors duration-300 group-hover:bg-[#c8f321]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-snug text-[#191932] transition-colors duration-300 group-hover:text-[#083f61] sm:text-lg">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#191932]/70">
                      {point.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
