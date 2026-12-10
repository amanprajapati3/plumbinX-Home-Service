
"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaGoogle, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { site, type HomeServiceFooterData, type SectionProps } from "@/data";

const socialIcons: Record<string, typeof FaFacebookF> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  twitter: FaTwitter,
  google: FaGoogle,
};

type ContactItem = { label: string; value: string; href: string };
type ContactData = { title: string; items: ContactItem[] };

export default function Footer({
  data,
  className = "",
}: SectionProps<HomeServiceFooterData>) {
  const content = data ?? site.footer;
  const contact = (content as unknown as { contact?: ContactData }).contact;
  const contactIcons: Record<string, typeof FaPhoneAlt> = {
    Phone: FaPhoneAlt,
    Email: FaEnvelope,
    Address: FaMapMarkerAlt,
  };

  const headingClass = "text-[18px] font-semibold text-[#191932]";
  const linkClass =
    "group inline-flex items-center gap-2 text-[14px] font-medium text-[#191932]/80 transition-all duration-300 hover:translate-x-1 hover:text-[#191932]";

  const legalLinks = content.legalLinks;

  return (
    <footer className={`bg-[#d3dcfc] pt-16 sm:pt-20 ${className}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="inline-block">
              <img
                src={content.logoImage}
                alt={site.header.site.siteName}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[280px] text-[15px] leading-7 text-[#191932]">
              {content.desc}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {content.socialLinks.map((social) => {
                const Icon = socialIcons[social.label.toLowerCase()] ?? FaFacebookF;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#191932]/20 bg-white text-[14px] text-[#191932] transition-all duration-300 hover:-translate-y-1 hover:border-[#c8f321] hover:bg-[#c8f321] hover:text-[#191932] hover:shadow-[0_10px_24px_rgba(200,243,33,0.35)]"
                  >
                    <Icon className="transition-transform duration-300 group-hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>

          {content.columns.slice(0, 2).map((col) => (
            <div key={col.title}>
              <h4 className={headingClass}>{col.title}</h4>
              <span className="mt-3 block h-[3px] w-10 rounded-full bg-[#191932]" />
              <ul className="mt-6 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1e2247] transition-transform duration-300 group-hover:scale-125" />
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#191932] transition-all duration-300 group-hover:w-full" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h4 className={headingClass}>{contact?.title ?? "Contact Us"}</h4>
            <span className="mt-3 block h-[3px] w-10 rounded-full bg-[#191932]" />
            <ul className="mt-5 space-y-5">
              {(contact?.items ?? []).map((item) => {
                const Icon = contactIcons[item.label] ?? FaPhoneAlt;
                return (
                  <li key={item.label}>
                    <a href={item.href} className="group flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#191932]/20 text-[18px] group-hover:text-[#bebee4] text-[#191932] transition-all duration-300 group-hover:bg-[#191932] group-hover:shadow-[#08080e]">
                        <Icon />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-semibold uppercase tracking-wide text-[#191932]">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-[14px] leading-6 text-[#191932]/80 transition-colors duration-300 group-hover:text-[#191932]">
                          {item.value}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#191932]/10 py-6 sm:mt-16">
          <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-medium text-[#191932]/80 transition-colors duration-300 hover:text-[#191932] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-center text-[14px] font-medium text-[#191932]/80 lg:text-right">
              Copyright &copy; PlumbinX. All right reserved. Powered by{" "}
              <a
                href="https://www.lestow.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#191932] underline decoration-[#c8f321] decoration-2 underline-offset-4 transition-colors duration-300 hover:text-[#6a8a00]"
              >
                Lestow
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
