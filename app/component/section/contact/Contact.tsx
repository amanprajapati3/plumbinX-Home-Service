"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWrench,
} from "react-icons/fa";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { site, type HomeServiceContactData, type SectionProps } from "@/data";
import Link from "next/link";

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
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function renderContactIcon(icon: string) {
  switch (icon) {
    case "email":
      return (
        <FaEnvelope aria-hidden="true" className="text-lg text-[#191932]" />
      );
    case "address":
      return (
        <FaMapMarkerAlt aria-hidden="true" className="text-lg text-[#191932]" />
      );
    case "clock":
      return <FaClock aria-hidden="true" className="text-lg text-[#191932]" />;
    case "phone":
    default:
      return (
        <FaPhoneAlt aria-hidden="true" className="text-lg text-[#191932]" />
      );
  }
}

type ContactMap = {
  id: string;
  embedUrl?: string;
  image?: string;
  imageAlt?: string;
  title?: string;
  officeTitle: string;
  officeAddress: string;
  statusLabel: string;
};

type Consent = {
  label: string;
  termsLabel: string;
  termsHref: string;
  andLabel: string;
  privacyLabel: string;
  privacyHref: string;
  suffix?: string;
};

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function ContactPage({
  data,
  className = "",
}: SectionProps<HomeServiceContactData>) {
  const content = data ?? site.contact;
  const { contactItems, form, map } = content as typeof content & {
    map: ContactMap;
    form: typeof content.form & { consent?: Consent };
  };
  const { ref, inView } = useInView<HTMLElement>();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setService("");
    setMessage("");
    setAgreed(false);
  };

  return (
    <main className={`bg-white text-[#191932] ${className}`}>
      <section ref={ref} className="py-14 md:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div
              className={`transition-all duration-700 ease-out lg:col-span-5 ${
                inView
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-8 opacity-0"
              }`}
            >
              <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
                {renderSiteIcon("shrink-0")}
                <span>{content.eyebrow}</span>
                <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
              </p>

              <h2 className="max-w-[420px] text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[40px]">
                {content.title.normal} <span>{content.title.highlighted}</span>
              </h2>

              <p className="mt-2 max-w-[460px] text-base leading-relaxed text-[#191932]">
                {content.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {contactItems.map((item) => {
                  const cardClasses =
                    "group flex min-h-[132px] flex-col items-start gap-4 rounded-2xl border border-[#191932]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#191932] hover:bg-[#191932] hover:text-white hover:shadow-lg";
                  const inner = (
                    <>
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#c8f321] text-[#191932] transition-transform duration-300 group-hover:scale-105">
                        {renderContactIcon(item.icon)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#191932]/55 transition-colors duration-300 group-hover:text-white/70">
                          {item.label}
                        </p>
                        <p className="mt-1.5 text-lg font-bold leading-snug text-[#191932] transition-colors duration-300 group-hover:text-white sm:text-[20px]">
                          {item.value}
                        </p>
                      </div>
                    </>
                  );

                  if (item.href) {
                    return (
                      <a key={item.id} href={item.href} className={cardClasses}>
                        {inner}
                      </a>
                    );
                  }

                  return (
                    <div key={item.id} className={cardClasses}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className={`transition-all duration-700 ease-out lg:col-span-7 ${
                inView ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: "140ms" }}
            >
              <div className="relative rounded-3xl border border-[#191932]/10 bg-white p-6 shadow-md sm:p-8 lg:p-10">
                <span
                  aria-hidden="true"
                  className="ml-6 -mt-9 mb-5 block h-1.5 w-24 rounded-b-full bg-[#c8f321] sm:ml-8"
                />

                <h3 className="text-2xl font-bold tracking-tight text-[#191932] sm:text-3xl">
                  {form.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-[#191932]/72 sm:text-lg">
                  {form.subtitle}
                </p>

                {submitted ? (
                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#c8f321] bg-[#f6f9e8] p-4 text-base text-[#191932]">
                    <FiCheckCircle
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-xl text-[#191932]"
                    />
                    <div>
                      <p className="font-semibold">{form.successMessage}</p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 text-sm font-bold underline underline-offset-4 hover:opacity-75"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#191932]"
                      >
                        {form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={form.namePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3.5 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#191932]"
                      >
                        {form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={form.emailPlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3.5 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-[#191932]"
                    >
                      {form.serviceLabel}
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3.5 text-base text-[#191932] transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                    >
                      <option value="">{form.servicePlaceholder}</option>
                      {form.services.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#191932]"
                    >
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={form.messagePlaceholder}
                      className="mt-2 w-full resize-none rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3.5 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {form.consent ? (
                    <label className="flex items-start gap-3 text-sm leading-6 text-[#191932]/80 sm:text-base">
                      <input
                        type="checkbox"
                        required
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#191932]"
                      />
                      <span>
                        {form.consent.label}{" "}
                        <Link
                          href={form.consent.termsHref}
                          className="font-semibold text-[#191932] underline underline-offset-4 hover:text-[#083f61]"
                        >
                          {form.consent.termsLabel}
                        </Link>{" "}
                        {form.consent.andLabel}{" "}
                        <Link
                          href={form.consent.privacyHref}
                          className="font-semibold text-[#191932] underline underline-offset-4 hover:text-[#083f61]"
                        >
                          {form.consent.privacyLabel}
                        </Link>
                        {form.consent.suffix ?? ""}
                      </span>
                    </label>
                  ) : null}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="group/submit inline-flex items-center gap-2.5 rounded-full bg-[#c8f321] py-1.5 pl-7 pr-2 text-sm font-bold text-[#191932] shadow-sm transition-all duration-300 hover:bg-[#191932] hover:text-white sm:text-base"
                    >
                      <span>{form.submitLabel}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#191932]/20 bg-white/40 text-[#191932] transition-all duration-300 group-hover/submit:border-[#c8f321] group-hover/submit:bg-[#c8f321] group-hover/submit:text-[#191932]">
                        <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover/submit:rotate-45" />
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div
            id={map.id}
            style={{ transitionDelay: "260ms" }}
            className={`mt-12 overflow-hidden rounded-3xl border border-[#191932]/10 bg-white shadow-sm transition-all duration-700 ease-out md:mt-14 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-3 border-b border-[#191932]/10 px-6 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#083f61]">
                  {map.title ?? "Our Location"}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#191932] sm:text-3xl">
                  {map.officeTitle}
                </h3>
                <p className="mt-2 text-base text-[#191932]/72 sm:text-lg">
                  {map.officeAddress}
                </p>
              </div>
              <p className="inline-flex items-center gap-2 self-start rounded-full bg-[#f6f9e8] px-4 py-2 text-sm font-semibold text-[#191932] sm:self-auto">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{map.statusLabel}</span>
              </p>
            </div>

            <div className="relative h-[340px] w-full bg-[#eef1ea] sm:h-[420px]">
              {map.embedUrl ? (
                <iframe
                  title={map.officeTitle}
                  src={map.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[15%]"
                />
              ) : map.image ? (
                <Image
                  src={map.image}
                  alt={map.imageAlt ?? map.officeTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
