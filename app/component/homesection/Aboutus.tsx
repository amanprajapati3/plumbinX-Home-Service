"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaClock,
  FaDollarSign,
  FaPlay,
  FaShieldAlt,
  FaWrench,
} from "react-icons/fa";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { site, type HomeServiceAboutPageData, type SectionProps } from "@/data";

type ParsedVideo =
  | { type: "direct"; src: string }
  | { type: "iframe"; src: string };

function renderAboutFeatureIcon(icon: string) {
  switch (icon) {
    case "shield":
      return <FaShieldAlt aria-hidden="true" className="text-2xl" />;
    case "clock":
      return <FaClock aria-hidden="true"  className="text-2xl"/>;
    case "dollar":
      return <FaDollarSign aria-hidden="true" className="text-2xl"/>;
    case "wrench":
    default:
      return <FaWrench aria-hidden="true" className="text-2xl"/>;
  }
}

function parseVideoSource(rawUrl?: string): ParsedVideo | null {
  if (!rawUrl) return null;
  const url = rawUrl.trim();
  if (!url) return null;

  // 1. Direct video file (local "/videos/demo.mp4" or remote CDN "https://.../video.mp4")
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) {
    return { type: "direct", src: url };
  }

  // 2. YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  if (ytMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // 3. Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // 4. Fallback for other embeddable URLs
  return { type: "iframe", src: url };
}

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
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function CountUp({
  value,
  suffix,
  start,
}: {
  value: string;
  suffix: string;
  start: boolean;
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const target = parseInt(value.replace(/,/g, ""), 10);
    const duration = 1800;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return (
    <>
      {n.toLocaleString("en-US")}
      {suffix}
    </>
  );
}

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function About({
  data,
  className = "",
  hideButton = false,
}: SectionProps<HomeServiceAboutPageData> & { hideButton?: boolean }) {
  const content = data ?? site.aboutPage;
  const pathname = usePathname();
  const { ref, inView } = useInView<HTMLElement>();
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const showButton = pathname === "/" && !hideButton;

  const parsedVideo = useMemo(
    () => parseVideoSource(content.videoUrl),
    [content.videoUrl],
  );

  // Close modal on Escape key & lock background scroll
  useEffect(() => {
    if (!isVideoOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoOpen]);

  const reveal = (delay: number) => ({
    className: `transition-all duration-700 ease-out ${
      inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <>
      <section ref={ref} className={`bg-white py-8 md:py-12 ${className}`}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-x-7 gap-y-7 sm:gap-y-9 lg:grid-cols-[1fr_1.6fr_1.36fr] lg:grid-rows-[auto_1fr] lg:gap-y-10">
            {/* Tablet (sm to <lg) row: Video (left) & Worker image (right) side-by-side */}
            <div className="order-2 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:items-stretch sm:gap-6 lg:contents">
              {/* Video thumbnail */}
              <div
                onClick={() => parsedVideo && setIsVideoOpen(true)}
                style={reveal(0).style}
                className={`${reveal(0).className} group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-3xl sm:aspect-[4/3] lg:order-1 lg:aspect-[5/6] lg:max-w-none`}
              >
                <Image
                  src={content.videoImage}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#191932]/0 transition-colors duration-500 group-hover:bg-[#191932]/25" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (parsedVideo) setIsVideoOpen(true);
                  }}
                  aria-label="Play video"
                  className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#c8f321] text-[#191932] transition-transform duration-300 group-hover:scale-110 lg:h-16 lg:w-16"
                >
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#c8f321]/50" />
                  <FaPlay className="relative ml-1 text-base" />
                </button>
              </div>

              {/* Worker image */}
              <div
                className={`${reveal(300).className} group relative aspect-[193/270] w-full overflow-hidden rounded-3xl sm:aspect-[4/3] lg:order-3 lg:row-span-2 lg:aspect-auto lg:min-h-[360px]`}
                style={reveal(300).style}
              >
                <Image
                  src={content.sideImages.subRight}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#c8f321] transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </div>

            {/* Text */}
            <div
              className={`${reveal(150).className} order-1 flex flex-col justify-center lg:order-2`}
              style={reveal(150).style}
            >
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
                {renderSiteIcon("shrink-0")}
                <span>{content.eyebrow}</span>
                <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
              </p>
              <h2 className="text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[40px]">
                {content.title} <span>{content.highlightedTitle}</span>
              </h2>
              <p className="mt-5 max-w-[470px] text-[15px] leading-relaxed text-[#191932] lg:text-base">
                {content.desc}
              </p>
              {pathname === "/about" && (
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {content.features.map((feature) => (
                    <li key={feature.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#c8f321]/40 text-[#191932]">
                        {renderAboutFeatureIcon(feature.icon)}
                      </span>
                      <span>
                        <span className="block text-base font-semibold text-[#191932]">
                          {feature.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-[#191932]">
                          {feature.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {showButton && (
                <div className="mt-6 flex items-center">
                  <Link
                    href={content.button.href}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-5 py-2.5 text-base font-semibold text-[#191932] transition-colors duration-300 hover:bg-[#b7e216]"
                  >
                    <span>{content.button.label}</span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="text-lg text-[#191932] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              )}
            </div>

            {/* Stats */}
            <div
              className={`${reveal(450).className} order-3 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:order-4 lg:col-span-2 lg:self-end`}
              style={reveal(450).style}
            >
              {content.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group relative border-t border-[#191932]/10 pt-5 before:absolute before:-top-px before:left-0 before:h-[2px] before:w-0 before:bg-[#c8f321] before:transition-all before:duration-500 hover:before:w-full"
                >
                  <p className="text-4xl font-medium text-[#191932] transition-transform duration-300 group-hover:translate-x-1 lg:text-[40px]">
                    <CountUp
                      value={stat.number}
                      suffix={stat.suffix}
                      start={inView}
                    />
                  </p>
                  <p className="mt-3 text-sm text-[#191932]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Video Modal */}
      {isVideoOpen && parsedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video Player"
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Close Cross Button */}
          <button
            type="button"
            onClick={() => setIsVideoOpen(false)}
            aria-label="Close video"
            className="fixed right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:rotate-90 hover:bg-[#c8f321] hover:text-[#191932]"
          >
            <FiX className="text-2xl" />
          </button>

          {/* Video Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-video w-full max-w-6xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15"
          >
            {parsedVideo.type === "direct" ? (
              <video
                src={parsedVideo.src}
                poster={content.videoImage}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            ) : (
              <iframe
                src={parsedVideo.src}
                title={content.title}
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}