"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronDown, FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { site, type HomeServiceHeaderData, type SectionProps } from "@/data";

export default function Header({
  data,
  className = "",
}: SectionProps<HomeServiceHeaderData>) {
  const content = data ?? site.header;
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "#") return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  const isParentActive = (item: {
    href: string;
    children?: { href: string }[];
  }) => {
    if (isActive(item.href)) return true;
    return item.children?.some((c) => isActive(c.href)) ?? false;
  };

  const logo = (
    <Link
      href="/"
      onClick={closeMobile}
      className="flex h-full items-center bg-[#c8f321] pl-5 pr-10 sm:pl-7 sm:pr-14 [clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]"
    >
      <Image
        src={content.site.logo.light}
        alt={content.site.siteName}
        width={1800}
        height={330}
        className="h-7 w-auto object-contain sm:h-9"
      />
    </Link>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#191932]/60 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl"
            : "bg-transparent"
        } ${className}`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1320px] items-stretch justify-between px-0 sm:h-[76px] lg:px-4">
          <div className="h-full shrink-0 self-stretch">{logo}</div>

          <nav className="hidden flex-1 items-center justify-center lg:flex">
            <ul className="flex items-center gap-9">
              {content.nav.map((item) => {
                const active = isParentActive(item);
                return (
                  <li key={item.label} className="group relative">
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          className={`relative flex items-center gap-1 py-6 text-[15px] font-medium transition-colors duration-300 hover:text-[#c8f321] ${
                            active ? "text-[#c8f321]" : "text-white"
                          }`}
                        >
                          {item.label}
                          <FiChevronDown className="text-base transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                          <span
                            className={`absolute bottom-4 left-0 h-[2px] rounded-full bg-[#c8f321] transition-all duration-300 ${
                              active ? "w-full" : "w-0 group-hover:w-full"
                            }`}
                          />
                        </button>
                        <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 translate-y-2 pt-1 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                          <ul className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                            {item.children.map((child) => {
                              const childActive = isActive(child.href);
                              return (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-300 ${
                                      childActive
                                        ? "bg-[#c8f321] text-[#191932]"
                                        : "text-[#191932] hover:bg-[#c8f321]/70"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={`relative block py-6 text-[15px] font-medium transition-colors duration-300 hover:text-[#c8f321] ${
                          active ? "text-[#c8f321]" : "text-white"
                        }`}
                      >
                        {item.label}
                        <span
                          className={`absolute bottom-4 left-0 h-[2px] rounded-full bg-[#c8f321] transition-all duration-300 ${
                            active ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href={content.site.ctaButton.href}
              className="group inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-6 py-2.5 text-base font-semibold text-[#191932] transition-colors duration-300 hover:bg-[#b7e216]"
            >
              <span>{content.site.ctaButton.label}</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="text-lg text-[#191932] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="my-auto mr-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-2xl text-white lg:hidden"
          >
            <FiMenu />
          </button>
        </div>
      </header>

      <div
        onClick={closeMobile}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-[70] flex h-full w-[300px] max-w-[85%] flex-col bg-[#191932] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[64px] items-stretch justify-between">
          {logo}
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMobile}
            className="my-auto mr-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-xl text-white"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {content.nav.map((item) => {
              const isOpen = openDropdown === item.label;
              const active = isParentActive(item);
              return (
                <li key={item.label} className="border-b border-white/10">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(isOpen ? null : item.label)
                        }
                        className={`flex w-full items-center justify-between py-4 text-left text-base font-medium transition-colors ${
                          active ? "text-[#c8f321]" : "text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#c8f321]" />
                          )}
                          {item.label}
                        </span>
                        <FiChevronDown
                          className={`text-xl transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#c8f321]" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <ul className="overflow-hidden">
                          {item.children.map((child) => {
                            const childActive = isActive(child.href);
                            return (
                              <li key={child.label}>
                                <Link
                                  href={child.href}
                                  onClick={closeMobile}
                                  className={`block py-2.5 pl-4 text-sm transition-colors ${
                                    childActive
                                      ? "font-semibold text-[#c8f321]"
                                      : "text-white/75 hover:text-[#c8f321]"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                          <li className="h-2" />
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      className={`flex items-center gap-2 py-4 text-base font-medium transition-colors hover:text-[#c8f321] ${
                        active ? "text-[#c8f321]" : "text-white"
                      }`}
                    >
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#c8f321]" />
                      )}
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 p-5">
          <Link
            href={content.site.ctaButton.href}
            onClick={closeMobile}
            className="flex-1 rounded-full bg-[#c8f321] px-6 py-3 text-center text-sm font-semibold text-[#191932]"
          >
            {content.site.ctaButton.label}
          </Link>
          <Link
            href={content.site.ctaButton.href}
            onClick={closeMobile}
            aria-label={content.site.ctaButton.label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c8f321] text-[#c8f321]"
          >
            <FiArrowUpRight className="text-lg" />
          </Link>
        </div>
      </aside>
    </>
  );
}
