"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaPhoneAlt,
  FaWrench,
} from "react-icons/fa";
import Link from "next/link";
import {
  site,
  type HomeServiceTeamData,
  type SectionProps,
} from "@/data";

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

export default function TeamPage({
  data,
  className = "",
}: SectionProps<HomeServiceTeamData>) {
  const content = data ?? site.team;
  const { members } = content;
  const { ref, inView } = useInView<HTMLElement>();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [dots, setDots] = useState(1);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      const pageCount = Math.max(
        1,
        Math.round(el.scrollWidth / Math.max(el.clientWidth, 1))
      );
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
  }, [members.length]);

  const scrollToDot = (dot: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const pageCount = Math.max(1, dots);
    const left = pageCount <= 1 ? 0 : (dot / (pageCount - 1)) * maxScroll;
    el.scrollTo({ left, behavior: "smooth" });
  };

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
              className={`mx-auto max-w-[420px] text-center text-[34px] font-medium leading-[1.15] text-[#191932] transition-all duration-700 ease-out sm:text-4xl lg:text-[40px] ${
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
              {content.subtitle}
            </p>
          </div>

          {/* Team Grid (horizontal scroll on mobile) */}
          <div
            ref={scrollerRef}
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:mt-12 lg:grid-cols-4 lg:gap-5"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {members.map((member, idx) => (
              <article
                key={member.id}
                style={{ transitionDelay: `${140 + idx * 70}ms` }}
                className="group relative min-w-[58%] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#191932]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:min-w-0 sm:shrink"
              >
                <div className="group/img relative aspect-[9/14] w-full overflow-hidden rounded-3xl bg-[#f6f7f9]">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 640px) 58vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                  />
                  <Link
                    href={`/team/${member.id}`}
                    aria-label={`View ${member.name}'s profile`}
                    className="absolute inset-0 z-10 rounded-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#c8f321]"
                  />

                  {/* Top-Right Quick-Action Icons: visible by default on mobile, slide-in on hover from sm up */}
                  <div className="pointer-events-auto absolute right-3 top-3 z-30 flex translate-x-0 flex-col gap-2.5 opacity-100 transition-all duration-300 ease-out sm:pointer-events-none sm:translate-x-4 sm:opacity-0 sm:group-hover/img:pointer-events-auto sm:group-hover/img:translate-x-0 sm:group-hover/img:opacity-100">
                    <a
                      href={member.phone}
                      aria-label={`Call ${member.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#191932] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[#c8f321] sm:h-10 sm:w-10"
                    >
                      <FaPhoneAlt
                        aria-hidden="true"
                        className="text-xs sm:text-sm"
                      />
                    </a>

                    <a
                      href={member.socialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} social profile`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#191932] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[#c8f321] sm:h-10 sm:w-10"
                    >
                      <FaFacebookF
                        aria-hidden="true"
                        className="text-xs sm:text-sm"
                      />
                    </a>

                    <a
                      href={member.email}
                      aria-label={`Email ${member.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#191932] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[#c8f321] sm:h-10 sm:w-10"
                    >
                      <FaEnvelope
                        aria-hidden="true"
                        className="text-xs sm:text-base"
                      />
                    </a>
                  </div>

                  {/* Top-Left Experience Tag */}
                  <div className="pointer-events-none absolute left-3 top-3 z-20">
                    <span className="inline-block rounded-full bg-[#c8f321] px-3 py-1 text-[11px] font-bold text-[#191932] shadow-sm">
                      {member.experience}
                    </span>
                  </div>

                  {/* Bottom Gradient Overlay: Name & Role */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#191932]/70 via-[#191932]/20 to-transparent px-4 pb-5 pt-16">
                    <h3 className="text-lg font-bold tracking-tight text-white drop-shadow-sm">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-white/90 drop-shadow-sm">
                      {member.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {dots > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-2 sm:hidden">
              {Array.from({ length: dots }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to team member ${i + 1}`}
                  onClick={() => scrollToDot(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeDot === i
                      ? "w-7 bg-[#191932]"
                      : "w-2.5 bg-[#191932]/20"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}