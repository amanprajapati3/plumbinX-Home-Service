import { Suspense } from "react";
import Image from "next/image";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import {
  FaCheckCircle,
  FaClipboardList,
  FaSearch,
  FaWrench,
} from "react-icons/fa";
import { site } from "@/data";
import BreadcrumbBanner from "@/app/component/common/BreadcrumbBanner";
import CtaBanner from "@/app/component/homesection/CTABanner";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

type ProcessIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
}>;

const processIcons: Record<string, ProcessIcon> = {
  search: FaSearch,
  plan: FaClipboardList,
  repair: FaWrench,
  verify: FaCheckCircle,
};

export function generateStaticParams() {
  return site.serviceDetails.map((service) => ({ slug: service.slug }));
}

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-[55vh] bg-white px-4 pt-28 text-[#191932]">
          <div className="mx-auto max-w-[1320px]" role="status">
            Loading service details...
          </div>
        </main>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = site.service.services.find((item) => item.slug === slug);
  const detail = site.serviceDetails.find((item) => item.slug === slug);

  if (!service || !detail) {
    notFound();
  }

  const { process } = detail;

  return (
    <>
      <BreadcrumbBanner
        title={detail.breadcrumb.title}
        current={detail.breadcrumb.current}
        home={detail.breadcrumb.home}
        parent={detail.breadcrumb.parent}
        image={detail.breadcrumb.image}
      />
      <main className="bg-white text-[#191932]">
        <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-10 sm:px-6 sm:pt-12 md:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
              <FaWrench aria-hidden="true" className="shrink-0" />
              <span>{detail.eyebrow}</span>
              <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
            </p>
            <h1 className="mx-auto max-w-[520px] text-center text-[34px] font-medium leading-[1.15] tracking-tight text-[#191932] sm:text-4xl lg:text-[40px]">
              {service.title}
            </h1>
          </div>

          <section className="mt-10 grid items-center gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div>
              <div className="max-w-[540px] space-y-3">
                {detail.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className=" leading-7 text-[#191932] text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className="mt-3 grid max-w-[560px] gap-x-6 gap-y-3 sm:grid-cols-2">
                {detail.points.map((point, index) => (
                  <li
                    key={point}
                    className="group flex items-start gap-3 text-base leading-6 text-[#191932]"
                  >
                    <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#c8f321]/25 text-lg font-bold text-[#191932] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#c8f321]">
                      {index + 1}
                    </span>
                    <span className="pt-2">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-[700px]">
              <div
                aria-hidden="true"
                className="absolute -right-2 -top-2 h-3/5 w-3/5 rounded-[32px] bg-[#c8f321]"
              />
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#f3f5f6]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[#c8f321] transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </div>
          </section>

          <section className="mt-8">
            <style>{`
              @keyframes serviceFadeUp {
                from {
                  opacity: 0;
                  transform: translateY(28px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }

              @keyframes dashFlow {
                0% {
                  stroke-dashoffset: 20;
                }
                100% {
                  stroke-dashoffset: 0;
                }
              }

              @keyframes dashFlowVertical {
                0% {
                  stroke-dashoffset: 20;
                }
                100% {
                  stroke-dashoffset: 0;
                }
              }

              @keyframes arrowNudge {
                0%, 100% {
                  transform: translateX(0);
                }
                50% {
                  transform: translateX(3px);
                }
              }

              .service-step-reveal {
                animation: serviceFadeUp 0.7s ease-out both;
              }

              .animate-dash-flow {
                animation: dashFlow 1.1s linear infinite;
              }

              .animate-dash-flow-vertical {
                animation: dashFlowVertical 1.1s linear infinite;
              }

              .animate-arrow-nudge {
                animation: arrowNudge 1.4s ease-in-out infinite;
              }
            `}</style>

            <div className="text-center">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#083f61]">
                <span
                  aria-hidden="true"
                  className="h-1 w-8 rounded-full bg-[#c8f321]"
                />
                Our Process
                <span
                  aria-hidden="true"
                  className="h-1 w-8 rounded-full bg-[#c8f321]"
                />
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#191932] sm:text-3xl lg:text-[38px]">
                {process.title}
              </h2>
            </div>

            <div className="relative mt-5 grid gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-12">
              {process.steps.map((stepItem, index) => {
                const Icon = processIcons[stepItem.icon] ?? FaWrench;
                const isLast = index === process.steps.length - 1;

                return (
                  <div
                    key={`${stepItem.title}-${index}`}
                    className="service-step-reveal relative flex flex-col"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-[#191932]/10 bg-white p-7 text-center shadow-[0_4px_20px_rgba(25,25,50,0.04)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:border-[#c8f321] hover:shadow-[0_24px_48px_-12px_rgba(25,25,50,0.16),0_0_0_2px_rgba(200,243,33,0.45)] sm:p-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#c8f321]/0 blur-2xl transition-all duration-500 group-hover:bg-[#c8f321]/25"
                      />

                      <span className="absolute right-5 top-5 text-xs font-extrabold tracking-widest text-[#191932]/25 transition-all duration-300 group-hover:scale-110 group-hover:text-[#191932]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#f3f5f6] text-3xl text-[#191932] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-[#191932] group-hover:text-[#c8f321] group-hover:shadow-[0_12px_24px_rgba(25,25,50,0.2)]">
                        <Icon aria-hidden={true} />
                      </span>

                      <h3 className="relative z-10 mt-6 text-xl font-bold tracking-tight text-[#191932] transition-colors duration-300 sm:text-[22px]">
                        {stepItem.title}
                      </h3>

                      <p className="relative z-10 mt-3 text-base leading-7 text-[#191932]/75">
                        {stepItem.description}
                      </p>

                      <span className="mt-auto block pt-6">
                        <span className="mx-auto block h-1 w-12 origin-center scale-x-50 rounded-full bg-[#191932]/15 transition-all duration-500 group-hover:w-20 group-hover:scale-x-100 group-hover:bg-[#c8f321]" />
                      </span>
                    </div>

                    {/* Desktop: Flowing dotted arrow pointing to next step */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 top-1/2 z-20 hidden w-12 -translate-y-1/2 items-center justify-center lg:flex"
                      >
                        <svg
                          viewBox="0 0 48 24"
                          fill="none"
                          className="h-6 w-12 overflow-visible"
                        >
                          <line
                            x1="2"
                            y1="12"
                            x2="38"
                            y2="12"
                            stroke="#191932"
                            strokeOpacity="0.45"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="4 6"
                            className="animate-dash-flow"
                          />
                          <path
                            d="M34 6L42 12L34 18"
                            stroke="#191932"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animate-arrow-nudge"
                          />
                        </svg>
                      </div>
                    )}

                    {/* Mobile: Flowing vertical dotted arrow */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none flex justify-center py-2 sm:hidden"
                      >
                        <svg
                          viewBox="0 0 24 36"
                          fill="none"
                          className="h-9 w-6 overflow-visible"
                        >
                          <line
                            x1="12"
                            y1="2"
                            x2="12"
                            y2="28"
                            stroke="#191932"
                            strokeOpacity="0.45"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="4 6"
                            className="animate-dash-flow-vertical"
                          />
                          <path
                            d="M6 24L12 32L18 24"
                            stroke="#191932"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <CtaBanner/>
    </>
  );
}