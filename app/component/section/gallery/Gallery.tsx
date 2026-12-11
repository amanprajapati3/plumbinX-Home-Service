"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { FaWrench } from "react-icons/fa";
import {
  site,
  type HomeServiceWorkGalleryData,
  type SectionProps,
} from "@/data";

type GalleryItem = HomeServiceWorkGalleryData["items"][number];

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

export default function WorkGalleryPage({
  data,
  className = "",
}: SectionProps<HomeServiceWorkGalleryData>) {
  const content = data ?? site.workGallery;
  const { items } = content;
  const { ref, inView } = useInView<HTMLElement>();

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Currently selected image
  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  // Previous image
  const showPrevious = () => {
    setSelectedIndex((prev) =>
      prev === null || items.length <= 1
        ? prev
        : (prev - 1 + items.length) % items.length
    );
  };

  // Next image
  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null || items.length <= 1
        ? prev
        : (prev + 1) % items.length
    );
  };

  // Keyboard navigation and background scroll lock
  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      }

      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null || items.length <= 1
            ? prev
            : (prev - 1 + items.length) % items.length
        );
      }

      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null || items.length <= 1
            ? prev
            : (prev + 1) % items.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, items.length]);

  // Three-column masonry layout across all items
  const columns = useMemo(() => {
    const cols: GalleryItem[][] = [[], [], []];

    items.forEach((item, idx) => {
      const targetCol =
        typeof item.column === "number" &&
        item.column >= 0 &&
        item.column <= 2
          ? item.column
          : idx % 3;

      cols[targetCol].push(item);
    });

    return cols;
  }, [items]);

  return (
    <main className={`bg-white text-[#191932] ${className}`}>
      <section ref={ref} className="py-8 md:py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
              <FaWrench aria-hidden="true" className="shrink-0" />
              <span>{content.eyebrow}</span>
              <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
            </p>

            <h2
              className={`mx-auto max-w-[420px] text-center text-[34px] font-medium leading-[1.15] text-[#191932] transition-all duration-700 ease-out sm:text-4xl lg:text-[40px] ${
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              {content.title.normal}{" "}
              <span>{content.title.highlighted}</span>
            </h2>

            <p
              className={`mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#191932] transition-all duration-700 ease-out ${
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              {content.subtitle}
            </p>
          </div>

          {/* Mobile: Smooth Touch Horizontal Scroll */}
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 touch-pan-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden">
            {items.map((item, idx) => (
              <article
                key={item.id}
                onClick={() => setSelectedIndex(idx)}
                className="group relative aspect-[4/3.5] w-[82vw] max-w-[340px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-3xl bg-[#f6f7f9] shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Category Tag */}
                <span className="absolute left-4 top-4 z-10 rounded-full bg-[#c8f321] px-3 py-1 text-[11px] font-bold text-[#191932] shadow-sm">
                  {item.category}
                </span>

                {/* Bottom Title Pill */}
                <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-sm">
                  <h3 className="truncate text-xs font-bold text-[#191932]">
                    {item.title}
                  </h3>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#191932] text-[#c8f321]">
                    <FiArrowUpRight className="text-sm" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Tablet & Desktop: Staggered 3-Column Gallery Grid */}
          <div className="mt-8 hidden gap-6 sm:grid sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {columns.map((colItems, colIdx) => (
              <div
                key={`gallery-col-${colIdx}`}
                className="flex flex-col gap-6"
              >
                {colItems.map((item) => {
                  const isTall =
                    (colIdx === 0 && item.column === 0) ||
                    (colIdx === 2 && item.column === 2);

                  return (
                    <article
                      key={item.id}
                      onClick={() => {
                        const index = items.findIndex((i) => i.id === item.id);
                        if (index !== -1) setSelectedIndex(index);
                      }}
                      className={`group relative w-full cursor-pointer overflow-hidden rounded-3xl bg-[#f6f7f9] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md ${
                        isTall ? "aspect-[4/4.6]" : "aspect-[4/3.1]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Category Tag */}
                      <span className="absolute left-4 top-4 z-10 rounded-full bg-[#c8f321] px-3 py-1 text-[14px] font-bold text-[#191932] shadow-sm">
                        {item.category}
                      </span>

                      {/* Bottom Title Pill */}
                      <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-sm">
                        <h3 className="truncate text-sm font-bold text-[#191932] sm:text-base">
                          {item.title}
                        </h3>

                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#191932] text-[#c8f321] transition-transform duration-300 group-hover:scale-105">
                          <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover:rotate-45" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Image Lightbox Slider */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101020]/95 p-3 backdrop-blur-md sm:p-6"
        >
          {/* Close Button */}
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:rotate-90 hover:bg-[#c8f321] hover:text-[#191932] sm:right-7 sm:top-7"
          >
            <FiX className="text-2xl" />
          </button>

          {/* Image Counter */}
          <div className="absolute left-5 top-5 z-20 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:left-8 sm:top-8">
            {selectedIndex + 1} / {items.length}
          </div>

          {/* Previous Button */}
          {items.length > 1 && (
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              className="absolute left-2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-[#c8f321] hover:text-[#191932] sm:left-6 sm:h-12 sm:w-12"
            >
              <FiChevronLeft className="text-2xl sm:text-3xl" />
            </button>
          )}

          {/* Main Image and Details */}
          <div
            key={selectedItem.id}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-6xl animate-in fade-in duration-200 flex-col items-center"
          >
            <Image
              src={selectedItem.image}
              alt={selectedItem.imageAlt}
              width={1600}
              height={1000}
              className="max-h-[75vh] w-full rounded-xl object-contain shadow-2xl sm:rounded-2xl"
            />

            {/* Image Details */}
            <div className="mt-4 flex w-full max-w-4xl flex-col items-center justify-center gap-2 text-center sm:flex-row sm:justify-between">
              <div>
                <span className="inline-block rounded-full bg-[#c8f321] px-3 py-1 text-[10px] font-bold text-[#191932]">
                  {selectedItem.category}
                </span>

                <h3 className="mt-2 text-base font-bold text-white sm:text-xl">
                  {selectedItem.title}
                </h3>
              </div>

              <span className="text-xs text-white/50">
                Use arrow keys to navigate
              </span>
            </div>
          </div>

          {/* Next Button */}
          {items.length > 1 && (
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-[#c8f321] hover:text-[#191932] sm:right-6 sm:h-12 sm:w-12"
            >
              <FiChevronRight className="text-2xl sm:text-3xl" />
            </button>
          )}
        </div>
      )}
    </main>
  );
}