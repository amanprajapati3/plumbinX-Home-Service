
"use client";

import { useEffect, useRef, useState } from "react";
import {
  site,
  type HomeServiceStatsBarData,
  type SectionProps,
} from "@/data";

function AnimatedNumber({
  value,
  start,
}: {
  value: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const target = parseInt(value.replace(/,/g, ""), 10);

    if (isNaN(target)) return;

    const duration = 1800;
    const startTime = performance.now();
    let animationFrame: number;

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(target * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value]);

  return <>{count.toLocaleString("en-US")}</>;
}

export default function StatsBar({
  data,
  className = "",
}: SectionProps<HomeServiceStatsBarData>) {
  const content = data ?? site.statsBar;
  const items = content.items;

  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.2 }
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <section
      aria-label="Key metrics"
      className={`bg-white pb-14 md:pb-20 ${className}`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div
          ref={ref}
          className={`relative overflow-hidden rounded-3xl bg-[#191932] px-6 py-8 text-white shadow-sm transition-all duration-700 ease-out sm:px-10 sm:py-10 ${
            inView
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-0">
            {items.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex flex-col justify-center ${
                  idx > 0
                    ? "lg:border-l lg:border-white/15 lg:pl-8 xl:pl-10"
                    : ""
                }`}
              >
                <span className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  <AnimatedNumber
                    value={stat.value}
                    start={inView}
                  />
                  {stat.value.replace(/[0-9,]/g, "")}
                </span>

                <span className="mt-1.5 text-xs text-white/75 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="absolute bottom-0 left-8 h-1 w-24 rounded-t-full bg-[#c8f321]"
          />
        </div>
      </div>
    </section>
  );
}
