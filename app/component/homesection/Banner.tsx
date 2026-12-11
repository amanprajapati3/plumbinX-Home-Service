import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { site, type HomeServiceBannerData, type SectionProps } from "@/data";

export default function Banner({
  data,
  className = "",
}: SectionProps<HomeServiceBannerData>) {
  const content = data ?? site.banner;
  const banner = content[0];
  const button = banner.buttons[0];

  return (
    <section
      className={`relative isolate flex min-h-[620px] items-center overflow-hidden lg:min-h-[650px] ${className}`}
    >
      {/* Background image */}
      <Image
        src={banner.bgImageUrl}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />

      <div className="mx-auto w-full max-w-[1320px] px-4 pb-16 pt-28 sm:px-6 lg:pb-0 lg:pt-20">
        <div className="relative flex min-h-[420px] flex-col justify-center lg:min-h-[560px]">
          {/* Left: heading + button */}
          <div className="max-w-[620px]">
            <h1 className="text-[34px] font-medium leading-[1.12] text-white sm:text-5xl lg:text-[56px]">
              {banner.title} <span>{banner.highlightedTitle}</span>
            </h1>

            <div className="mt-10 flex items-center lg:mt-14">
              <Link
                href={button.href}
                className="group inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/10 px-6 py-3 text-base font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white/20"
              >
                <span>{button.label}</span>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="text-lg text-white transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Right: small text + image card */}
          <div className="mt-10 w-full max-w-[250px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:max-w-[260px]">
            <p className="mb-3 text-[13px] font-medium leading-snug text-white/95">
              {banner.sideCard.text}
            </p>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border-[3px] border-white/70 bg-white/20 backdrop-blur-sm">
              <Image
                src={banner.sideCard.image}
                alt={banner.sideCard.imageAlt}
                fill
                sizes="(max-width: 1024px) 250px, 260px"
                className="object-cover hover:scale-110 transition-all duration-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
