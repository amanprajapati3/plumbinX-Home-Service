import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiPhoneCall } from "react-icons/fi";
import { site, type HomeServiceCtaBannerData, type SectionProps } from "@/data";

export default function CtaBanner({
  data,
  className = "",
}: SectionProps<HomeServiceCtaBannerData>) {
  const content = data ?? site.ctaBanner;
  const primary = content.buttons[0];
  const secondary = content.buttons[1];

  return (
    <section className={`bg-white pb-8 md:pb-12 ${className}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="group relative isolate overflow-hidden rounded-[28px] bg-[#191932] px-6 py-12 text-center sm:px-10 lg:rounded-[40px] ">
          {/* bg image (zooms on hover) */}
          <Image
            src={content.bgImageUrl}
            alt=""
            fill
            sizes="100vw"
            className="-z-30 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
          />
          {/* navy overlay */}
          <div className="absolute inset-0 -z-20 bg-[#191932]/80 transition-colors duration-700 group-hover:bg-[#191932]/70" />
          {/* dotted pattern */}
          <div className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:22px_22px]" />
          {/* lime accents */}
          <div className="absolute -left-20 -top-20 -z-10 h-56 w-56 rounded-full border-[28px] border-[#c8f321]/20 transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute -bottom-24 -right-16 -z-10 h-64 w-64 rounded-full bg-[#c8f321]/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute bottom-0 left-0 -z-10 h-2 w-40 bg-[#c8f321] [clip-path:polygon(0_0,100%_0,92%_100%,0_100%)] transition-all duration-500 group-hover:w-64" />

          {/* content */}
          <h2 className="mx-auto max-w-[780px] text-[34px] font-medium leading-[1.12] text-white sm:text-5xl lg:text-[52px]">
            {content.title.normal}{" "}
            <span className="text-[#c8f321]">{content.title.highlighted}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-sm leading-relaxed text-white/75 lg:text-base">
            {content.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={primary.href}
              className="group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#c8f321] px-7 py-3.5 text-base font-semibold text-[#191932] transition-transform duration-300 before:absolute before:-left-full before:top-0 before:h-full before:w-1/2 before:skew-x-[-20deg] before:bg-white/60 before:transition-all before:duration-700 hover:scale-105 hover:bg-[#b7e216] hover:before:left-[130%]"
            >
              <span className="relative">{primary.label}</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="relative text-lg text-[#191932] transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </Link>

            <Link
              href={secondary.href}
              className="group/call flex items-center gap-2 rounded-full border border-white/50 px-6 py-3.5 text-base font-medium text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#191932]"
            >
              <FiPhoneCall className="transition-transform duration-300 group-hover/call:rotate-[20deg] group-hover/call:scale-110" />
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
