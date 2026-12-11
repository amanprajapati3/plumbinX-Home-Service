"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaQuoteLeft, FaStar, FaWrench } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiPlus } from "react-icons/fi";
import {
  site,
  type HomeServiceTestimonialData,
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

type TestimonialProps = SectionProps<HomeServiceTestimonialData> & {
  layout?: "feature" | "grid";
  limit?: number;
};

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function Testimonial({
  data,
  className = "",
  layout = "feature",
  limit,
}: TestimonialProps) {
  const content = data ?? site.testimonial;
  const items = (limit ? content.testimonialItems.slice(0, limit) : content.testimonialItems) ?? [];
  const { ref, inView } = useInView<HTMLElement>();

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [dots, setDots] = useState(1);

  const goTo = (next: number) => {
    if (!items?.length || items.length < 2) return;
    setVisible(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setIndex((next + items.length) % items.length);
      setVisible(true);
    }, 300);
  };

  useEffect(() => {
    if (layout !== "feature" || !items || items.length < 2) return;
    const id = setInterval(() => goTo(index + 1), 6000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, items?.length, layout]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    if (layout !== "grid") return;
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
  }, [layout, items.length]);

  const scrollToDot = (dot: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const pageCount = Math.max(1, dots);
    const left = pageCount <= 1 ? 0 : (dot / (pageCount - 1)) * maxScroll;
    el.scrollTo({ left, behavior: "smooth" });
  };

  if (!items || items.length === 0) return null;

  const current = items[index] ?? items[0];
  const avatars = content.trust.avatarImages.slice(0, 3);
  const pad = (n: number) => String(n).padStart(2, "0");

  const reveal = (delay: number, from = "translate-y-10") => ({
    className: `transition-all duration-700 ease-out ${
      inView ? "translate-x-0 translate-y-0 opacity-100" : `${from} opacity-0`
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section ref={ref} className={`bg-white py-8 md:py-12 ${className}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className={`${reveal(0).className} text-center`} style={reveal(0).style}>
          <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
            {renderSiteIcon("shrink-0")}
            <span>{content.eyebrow}</span>
            <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
          </p>
          <h2 className="text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[44px]">
            {content.title.normal} <span>{content.title.highlighted}</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#191932]">
            {content.description}
          </p>
        </div>

        {layout === "grid" ? (
          <>
            <div
              ref={scrollerRef}
              className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:mt-12 lg:grid-cols-3 lg:gap-6"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {items.map((item, i) => (
                <article
                  key={item.id}
                  className={`group relative min-w-[86%] snap-start overflow-hidden rounded-[28px] border border-[#191932]/10 bg-[#f8faef] p-6 shadow-[0_8px_24px_rgba(25,25,50,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(25,25,50,0.12)] sm:min-w-0 ${
                    inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                  }`}
                  style={{ transitionDelay: inView ? `${120 + i * 90}ms` : "0ms" }}
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#c8f321]/25 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c8f321] text-lg text-[#191932]">
                      <FaQuoteLeft />
                    </span>
                    <div className="flex gap-0.5 text-sm text-[#f5b301]" aria-label={`${item.stars} out of 5 stars`}>
                      {Array.from({ length: item.stars }).map((_, s) => (
                        <FaStar key={s} />
                      ))}
                    </div>
                  </div>

                  <p className="mt-6 text-[15px] leading-7 text-[#191932]/85 sm:text-base">
                    “{item.quote}”
                  </p>

                  <div className="mt-7 flex items-center gap-4 border-t border-[#191932]/10 pt-5">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#c8f321]/60">
                      <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover object-top" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-[#191932]">{item.name}</p>
                      <p className="mt-0.5 text-sm text-[#191932]/65">{item.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 sm:hidden">
              {Array.from({ length: dots }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial slide ${i + 1}`}
                  onClick={() => scrollToDot(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeDot === i ? "w-7 bg-[#191932]" : "w-2.5 bg-[#191932]/20"
                  }`}
                />
              ))}
            </div>
          </>
        ) : (
          <div
            className={`${reveal(150).className} group/card relative isolate mt-10 overflow-hidden rounded-[32px] bg-[#f3f6e8] p-5 sm:p-8 lg:mt-14 lg:rounded-[44px] lg:p-12`}
            style={reveal(150).style}
          >
            <div className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(rgba(25,25,50,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#c8f321]/40 blur-3xl transition-transform duration-1000 group-hover/card:scale-125" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-64 w-64 rounded-full border-[26px] border-[#c8f321]/40 transition-transform duration-1000 group-hover/card:scale-110" />
            <FaQuoteLeft className="pointer-events-none absolute right-6 top-6 -z-10 text-[120px] text-[#191932]/[0.05] sm:text-[180px] lg:right-12 lg:top-8 lg:text-[240px]" />

            <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-16">
              <div className="group/img relative mx-auto w-full max-w-[440px] lg:mx-0 lg:max-w-none">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] bg-[#c8f321] transition-transform duration-500 group-hover/img:translate-x-6 group-hover/img:translate-y-6 sm:translate-x-5 sm:translate-y-5" />
                <div className="relative aspect-[4/3.5] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_rgba(25,25,50,0.18)]">
                  <Image
                    key={`${current.image}-${current.id}`}
                    src={current.image}
                    alt={current.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className={`object-cover object-top transition-all duration-700 group-hover/img:scale-110 ${
                      visible ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191932]/40 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl bg-[#191932] px-4 py-3 text-white shadow-[0_16px_40px_rgba(25,25,50,0.35)] transition-transform duration-500 hover:-translate-y-1 sm:-left-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c8f321] text-[#191932]">
                    <FaStar />
                  </span>
                  <div>
                    <div className="flex gap-0.5 text-[10px] text-[#f5b301]" aria-label={`${current.stars} out of 5 stars`}>
                      {Array.from({ length: current.stars }).map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold">{current.stars}/5 Rating</p>
                  </div>
                </div>
                <div className="absolute -right-2 -top-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#191932] text-xl text-[#c8f321] shadow-lg transition-transform duration-500 hover:rotate-[30deg] sm:-right-5 sm:h-16 sm:w-16">
                  <FaWrench />
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c8f321] text-lg text-[#191932]">
                    <FaQuoteLeft />
                  </span>
                  <span className="h-px flex-1 bg-[#191932]/15" />
                  <div className="flex gap-0.5 text-sm text-[#f5b301]" aria-label={`${current.stars} out of 5 stars`}>
                    {Array.from({ length: current.stars }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>

                <div className={`transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                  <p className="mt-7 text-xl font-medium leading-snug text-[#191932] sm:text-2xl lg:text-[28px] lg:leading-[1.35]">
                    “{current.quote}”
                  </p>
                  <div className="mt-7 flex items-center gap-4">
                    <span className="h-12 w-1 rounded-full bg-[#c8f321]" />
                    <div>
                      <p className="text-base font-semibold text-[#191932]">{current.name}</p>
                      <p className="mt-0.5 text-sm italic text-[#191932]/70">{current.role}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-5 lg:mt-10">
                  <span className="text-sm font-semibold text-[#191932]">
                    {pad(index + 1)}
                    <span className="text-[#191932]/40"> / {pad(items.length)}</span>
                  </span>
                  <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#191932]/10">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-[#191932] transition-all duration-700" style={{ width: `${((index + 1) / items.length) * 100}%` }} />
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" aria-label="Previous testimonial" onClick={() => goTo(index - 1)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#191932]/25 text-[#191932] transition-all duration-300 hover:scale-110 hover:border-[#191932] hover:bg-[#191932] hover:text-white">
                      <FiChevronLeft className="text-lg" />
                    </button>
                    <button type="button" aria-label="Next testimonial" onClick={() => goTo(index + 1)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#191932]/25 text-[#191932] transition-all duration-300 hover:scale-110 hover:border-[#191932] hover:bg-[#191932] hover:text-white">
                      <FiChevronRight className="text-lg" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-4 border-t border-[#191932]/10 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
              <div className="flex items-center">
                {avatars.map((src, i) => (
                  <Image key={`${src}-${i}`} src={src} alt={`Client avatar ${i + 1}`} width={44} height={44} className={`h-11 w-11 rounded-full border-2 border-white object-cover transition-transform duration-300 hover:z-10 hover:-translate-y-1 hover:scale-110 ${i > 0 ? "-ml-3" : ""}`} />
                ))}
                <span className="group -ml-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#c8f321] text-[#191932]">
                  <FiPlus className="transition-transform duration-500 group-hover:rotate-180" />
                </span>
              </div>
              <p className="text-base font-medium text-[#191932] lg:text-lg">{content.trust.text}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
