"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  FaCheck,
  FaClock,
  FaPhoneAlt,
  FaShieldAlt,
  FaWrench,
} from "react-icons/fa";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import {
  site,
  type HomeServiceServiceEnquiryData,
  type SectionProps,
} from "@/data";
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
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function renderHighlightIcon(icon: string) {
  switch (icon) {
    case "shield":
      return <FaShieldAlt aria-hidden="true" className="text-base text-[#191932]" />;
    case "check":
      return <FaCheck aria-hidden="true" className="text-base text-[#191932]" />;
    case "clock":
    default:
      return <FaClock aria-hidden="true" className="text-base text-[#191932]" />;
  }
}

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

export default function ServiceEnquiryPage({
  data,
  className = "",
}: SectionProps<HomeServiceServiceEnquiryData>) {
  const content = data ?? site.serviceEnquiry;
  const { highlights, urgentHelp, form } = content as typeof content & { form: typeof content.form & { consent?: Consent } };
  const { ref, inView } = useInView<HTMLElement>();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceRequired, setServiceRequired] = useState("");
  const [address, setAddress] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [details, setDetails] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
    setFullName("");
    setPhone("");
    setEmail("");
    setServiceRequired("");
    setAddress("");
    setPreferredDate("");
    setPreferredTime("");
    setDetails("");
    setAgreed(false);
  };

  return (
    <main className={`bg-white text-[#191932] ${className}`}>
      <section ref={ref} className="py-14 md:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div
              className={`transition-all duration-700 ease-out lg:col-span-5 ${
                inView ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
              }`}
            >
              <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
                <FaWrench aria-hidden="true" className="shrink-0" />
                <span>{content.eyebrow}</span>
                <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
              </p>

              <h2 className="max-w-[420px] text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[40px]">
                {content.title.normal} <span>{content.title.highlighted}</span>
              </h2>

              <p className="mt-2 max-w-[430px] text-base leading-relaxed text-[#191932]">
                {content.description}
              </p>

              <div className="mt-8 space-y-6">
                {highlights.map((item) => (
                  <div key={item.id} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c8f321] shadow-sm">
                      {renderHighlightIcon(item.icon)}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#191932]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-7 text-[#191932]/72">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid overflow-hidden rounded-3xl bg-[#191932] text-white shadow-md sm:grid-cols-12">
                <div className="relative flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                  <span aria-hidden="true" className="mb-3 block h-1 w-16 rounded-full bg-[#c8f321]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#c8f321]">
                      {urgentHelp.eyebrow}
                    </p>
                    <p className="mt-2 text-base font-bold leading-snug text-white">
                      {urgentHelp.description}
                    </p>
                  </div>

                  <a
                    href={urgentHelp.phoneHref}
                    className="mt-5 inline-flex items-center gap-3 text-base font-bold text-white transition-colors hover:text-[#c8f321]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c8f321] text-[#191932]">
                      <FaPhoneAlt aria-hidden="true" className="text-sm" />
                    </span>
                    <span>{urgentHelp.phoneLabel}</span>
                  </a>
                </div>

                <div className="relative min-h-[160px] bg-[#f6f7f9] sm:col-span-5 sm:min-h-full">
                  <Image
                    src={urgentHelp.image}
                    alt={urgentHelp.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div
              className={`transition-all duration-700 ease-out lg:col-span-7 ${
                inView ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: "140ms" }}
            >
              <div className="relative rounded-3xl border border-[#191932]/10 bg-white p-6 shadow-md sm:p-8 lg:p-9">
                <span
                  aria-hidden="true"
                  className="ml-6 -mt-9 mb-4 block h-1.5 w-24 rounded-b-full bg-[#c8f321] sm:ml-8"
                />

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#c8f321]" />
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#191932]/70">
                    {form.eyebrow}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#191932] sm:text-2xl">
                  {form.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#191932]/72 sm:text-base">
                  {form.subtitle}
                </p>

                {submitted ? (
                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#c8f321] bg-[#f6f9e8] p-4 text-base text-[#191932]">
                    <FiCheckCircle aria-hidden="true" className="mt-0.5 shrink-0 text-xl text-[#191932]" />
                    <div>
                      <p className="font-semibold">{form.successMessage}</p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 text-sm font-bold underline underline-offset-4 hover:opacity-75"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-full-name" className="block text-sm font-semibold text-[#191932]">
                        {form.fullNameLabel}
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={form.fullNamePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-[#191932]">
                        {form.phoneLabel}
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={form.phonePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-email" className="block text-sm font-semibold text-[#191932]">
                        {form.emailLabel}
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={form.emailPlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="enquiry-service" className="block text-sm font-semibold text-[#191932]">
                        {form.serviceLabel}
                      </label>
                      <select
                        id="enquiry-service"
                        required
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      >
                        <option value="">{form.servicePlaceholder}</option>
                        {form.services.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-address" className="block text-sm font-semibold text-[#191932]">
                      {form.addressLabel}
                    </label>
                    <input
                      id="enquiry-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={form.addressPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-date" className="block text-sm font-semibold text-[#191932]">
                        {form.dateLabel}
                      </label>
                      <input
                        id="enquiry-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="enquiry-time" className="block text-sm font-semibold text-[#191932]">
                        {form.timeLabel}
                      </label>
                      <select
                        id="enquiry-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
                      >
                        <option value="">{form.timePlaceholder}</option>
                        {form.timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-details" className="block text-sm font-semibold text-[#191932]">
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="enquiry-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={form.messagePlaceholder}
                      className="mt-2 w-full resize-none rounded-xl border border-[#191932]/15 bg-[#fafbf8] px-4 py-3 text-base text-[#191932] placeholder:text-[#191932]/40 transition-colors focus:border-[#191932] focus:bg-white focus:outline-none"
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
                        <Link href={form.consent.termsHref} className="font-semibold text-[#191932] underline underline-offset-4 hover:text-[#083f61]">
                          {form.consent.termsLabel}
                        </Link>{" "}
                        {form.consent.andLabel}{" "}
                        <Link href={form.consent.privacyHref} className="font-semibold text-[#191932] underline underline-offset-4 hover:text-[#083f61]">
                          {form.consent.privacyLabel}
                        </Link>
                        {form.consent.suffix ?? ""}
                      </span>
                    </label>
                  ) : null}

                  <div className="pt-1">
                    <button type="submit" className="group/submit inline-flex items-center gap-2.5">
                      <span className="rounded-full bg-[#c8f321] px-6 py-3 text-sm font-bold text-[#191932] shadow-sm transition-all duration-300 group-hover/submit:bg-[#191932] group-hover/submit:text-white sm:text-base">
                        {form.submitLabel}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#191932]/20 text-[#191932] transition-all duration-300 group-hover/submit:border-[#c8f321] group-hover/submit:bg-[#c8f321]">
                        <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover/submit:rotate-45" />
                      </span>
                    </button>

                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
