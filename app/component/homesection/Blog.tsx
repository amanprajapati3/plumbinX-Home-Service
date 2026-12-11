"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaWrench } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { site, type HomeServiceBlogData, type SectionProps } from "@/data";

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

type BlogProps = SectionProps<HomeServiceBlogData> & {
  limit?: number;
  showViewAll?: boolean;
  showExcerpt?: boolean;
};

type BlogPost = (typeof site.blog.posts)[number] & { excerpt?: string };

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function Blog({
  data,
  className = "",
  limit,
  showViewAll = false,
  showExcerpt = false,
}: BlogProps) {
  const content = data ?? site.blog;
  const posts = (limit ? content.posts.slice(0, limit) : content.posts) as BlogPost[];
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
  }, [posts.length]);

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
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:mt-12 lg:grid-cols-4"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {posts.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className={`group block min-w-[84%] snap-start rounded-3xl border border-[#191932]/10 bg-white p-1.5 shadow-[0_2px_12px_rgba(25,25,50,0.04)] transition-all duration-700  hover:border-[#c8f321] hover:shadow-[0_24px_50px_rgba(25,25,50,0.14)] sm:min-w-0 ${
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: inView ? `${150 + i * 150}ms` : "0ms" }}
            >
              <div className="relative aspect-[190/165] overflow-hidden rounded-[20px]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#191932]/0 transition-colors duration-500 group-hover:bg-[#191932]/20" />
              </div>

              <div className="px-3 pb-3 pt-5">
                <h3 className="min-h-[44px] text-base font-medium leading-snug text-[#191932] transition-colors duration-300 lg:text-2xl">
                  {post.title}
                </h3>

                {showExcerpt && post.excerpt ? (
                  <p className="mt-3 text-sm leading-6 text-[#191932]/75">
                    {post.excerpt}
                  </p>
                ) : null}

                <div className="mt-5 flex items-center">
                  <span className="group inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-5 py-2.5 text-base font-semibold text-[#191932] transition-colors duration-300 hover:bg-[#b7e216]">
                    <span>{post.buttonLabel}</span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="text-lg text-[#191932] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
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
                aria-label={`Go to blog slide ${i + 1}`}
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
