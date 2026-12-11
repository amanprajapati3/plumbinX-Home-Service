"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaWrench } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { site, type HomeServiceServiceData, type SectionProps } from "@/data";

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

type ServiceProps = SectionProps<HomeServiceServiceData> & {
  limit?: number;
  showViewAll?: boolean;
};

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function Service({
  data,
  className = "",
  limit,
  showViewAll = false,
}: ServiceProps) {
  const content = data ?? site.service;
  const services = limit ? content.services.slice(0, limit) : content.services;
  const { ref, inView } = useInView<HTMLElement>();
  const viewAll = (content as typeof content & { viewAll?: { label: string; href: string } }).viewAll;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [dots, setDots] = useState(1);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      const pageCount = Math.max(1, Math.round(el.scrollWidth / Math.max(el.clientWidth, 1)));
      setDots(pageCount);
      if (maxScroll <= 4) {
        setActiveDot(0);
        return;
      }
      const page = Math.round((el.scrollLeft / maxScroll) * (pageCount - 1));
      setActiveDot(Math.min(Math.max(page, 0), pageCount - 1));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [services.length]);

  const scrollToDot = (dot: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const pageCount = Math.max(1, dots);
    const left = pageCount <= 1 ? 0 : (dot / (pageCount - 1)) * maxScroll;
    el.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <section ref={ref} className={`bg-white py-8 md:py-12 ${className}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="text-center">
          <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
            {renderSiteIcon("shrink-0")}
            <span>{content.eyebrow}</span>
            <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
          </p>
          <h2
            className={`mx-auto max-w-[420px] text-center text-[34px] font-medium leading-[1.15] text-[#191932] transition-all duration-700 sm:text-4xl lg:text-[40px] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {content.title.normal} <span>{content.title.highlighted}</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#191932]">
            {content.description}
          </p>
        </div>

        <div
          ref={scrollerRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:mt-12 lg:grid-cols-4 lg:gap-6"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {services.map((service, i) => (
            <Link
              key={service.id}
              href={service.href}
              className={`group relative block aspect-[142/197] min-w-[82%] snap-start overflow-hidden rounded-3xl transition-all duration-700  hover:shadow-[0_24px_50px_rgba(25,25,50,0.22)] sm:min-w-0 ${
                inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: inView ? `${150 + i * 120}ms` : "0ms" }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191932]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* hover arrow */}
              <span className="absolute right-4 top-4 flex h-11 w-11 -rotate-45 items-center justify-center rounded-full bg-[#c8f321] text-[#191932] opacity-0 transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100">
                <FiArrowUpRight className="text-xl" />
              </span>

              {/* label */}
              <div className="absolute bottom-0 left-0 w-full bg-[#c8f321] px-5 pb-4 pt-5 pr-10 transition-all duration-500 [clip-path:polygon(0_14%,92%_14%,100%_100%,0_100%)] group-hover:bg-[#191932] group-hover:pt-7">
                <h3 className="mt-2 text-[15px] font-semibold leading-tight text-[#191932] transition-colors duration-500 group-hover:text-[#c8f321] lg:text-base">
                  {service.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {dots > 1 ? (
          <div className="mt-6 flex items-center justify-center gap-2 sm:hidden">
            {Array.from({ length: dots }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to service slide ${i + 1}`}
                onClick={() => scrollToDot(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeDot === i ? "w-7 bg-[#191932]" : "w-2.5 bg-[#191932]/20"
                }`}
              />
            ))}
          </div>
        ) : null}

        {showViewAll && viewAll ? (
          <div className="mt-10 flex justify-center">
            <Link
              href={viewAll.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-7 py-3 text-base font-semibold text-[#191932] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b7e216] hover:shadow-[0_10px_24px_rgba(200,243,33,0.35)]"
            >
              <span>{viewAll.label}</span>
              <FiArrowUpRight className="text-lg" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
