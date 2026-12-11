"use client";

import { useState } from "react";
import Link from "next/link";
import { FaAward, FaCheck, FaShieldAlt, FaWrench } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { site, type HomeServicePricingData } from "@/data";

type BillingCycle = "monthly" | "yearly";

function renderPlanIcon(icon: string) {
  switch (icon) {
    case "shield":
      return <FaShieldAlt aria-hidden="true" className="text-2xl" />;
    case "award":
      return <FaAward aria-hidden="true" className="text-2xl" />;
    case "wrench":
    default:
      return <FaWrench aria-hidden="true" className="text-2xl" />;
  }
}

const siteIconMap: Record<string, typeof FaWrench> = { wrench: FaWrench };

function renderSiteIcon(className?: string) {
  const Icon = siteIconMap[site.icons.eyebrow] ?? FaWrench;
  return <Icon aria-hidden="true" className={className} />;
}

export default function PricePage() {
  const content: HomeServicePricingData = site.pricing;
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [activePlanId, setActivePlanId] = useState(content.featuredPlanId);

  return (
    <main className="bg-white text-[#191932]">
      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-1 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#083f61]">
              <FaWrench aria-hidden="true" className="shrink-0" />
              <span>{content.eyebrow}</span>
              <FaWrench aria-hidden="true" className="shrink-0 -scale-x-100" />
            </p>

            <h2 className="mx-auto max-w-[420px] text-center text-[34px] font-medium leading-[1.15] text-[#191932] sm:text-4xl lg:text-[40px]">
              {content.title.normal} <span>{content.title.highlighted}</span>
            </h2>

            <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#191932]">
              {content.description}
            </p>

            <div className="relative mt-6 inline-flex rounded-full bg-[#f3f6e8] p-1">
              <span className="absolute -right-2 -top-4 rounded-full bg-[#c8f321] px-2.5 py-1 text-[12px] font-bold text-[#191932]">
                {content.billing.saveLabel}
              </span>
              <div
                role="group"
                aria-label="Billing period"
                className="inline-flex"
              >
                <button
                  type="button"
                  aria-pressed={billingCycle === "monthly"}
                  onClick={() => setBillingCycle("monthly")}
                  className={`min-w-[88px] rounded-full px-5 py-2 text-base font-medium transition-colors ${
                    billingCycle === "monthly"
                      ? "bg-[#191932] text-white"
                      : "text-[#191932] hover:bg-white/70"
                  }`}
                >
                  {content.billing.monthlyLabel}
                </button>
                <button
                  type="button"
                  aria-pressed={billingCycle === "yearly"}
                  onClick={() => setBillingCycle("yearly")}
                  className={`min-w-[88px] rounded-full px-5 py-2 text-base font-medium transition-colors ${
                    billingCycle === "yearly"
                      ? "bg-[#191932] text-white"
                      : "text-[#191932] hover:bg-white/70"
                  }`}
                >
                  {content.billing.yearlyLabel}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-12">
            {content.plans.map((plan) => {
              const isActive = activePlanId === plan.id;
              const price =
                billingCycle === "monthly"
                  ? plan.monthlyPrice
                  : plan.yearlyPrice;
              const period =
                billingCycle === "monthly"
                  ? content.billing.monthlyPeriod
                  : content.billing.yearlyPeriod;

              return (
                <article
                  key={plan.id}
                  onClick={() => setActivePlanId(plan.id)}
                  className={`relative flex min-h-[430px] cursor-pointer flex-col overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                    isActive
                      ? "border-[#191932] bg-[#191932] text-white shadow-[0_18px_35px_rgba(25,25,50,0.28)]"
                      : "border-[#191932]/10 bg-white text-[#191932] shadow-[0_10px_24px_rgba(25,25,50,0.12)] hover:shadow-[0_18px_35px_rgba(25,25,50,0.18)]"
                  }`}
                >
                  {isActive && (
                    <div
                      className="absolute left-0 top-0 z-10 w-[64%] bg-[#c8f321] px-5 py-2 text-[9px] font-bold uppercase tracking-[0.08em] text-[#191932]"
                      style={{
                        clipPath:
                          "polygon(0 0, 100% 0, 110% 100%, 0 100%)",
                      }}
                    >
                      {plan.id === content.featuredPlanId
                        ? plan.tier
                        : content.selectedPlanLabel}
                    </div>
                  )}

                  <div className={`flex flex-1 flex-col px-5 pb-4 sm:px-6 ${isActive ? "pt-10" : "pt-5"}`}>
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${
                          isActive ? "bg-[#c8f321]" : "bg-[#f3f6e8]"
                        }`}
                      >
                        {renderPlanIcon(plan.icon)}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold leading-tight">
                          <button
                            type="button"
                            aria-pressed={isActive}
                            aria-label={`Select ${plan.name} plan`}
                            onClick={(event) => {
                              event.stopPropagation();
                              setActivePlanId(plan.id);
                            }}
                            className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8f321]"
                          >
                            {plan.name}
                          </button>
                        </h3>
                        <p
                          className={`mt-1 text-xs ${
                            isActive ? "text-[#c8f321]" : "text-[#191932]/55"
                          }`}
                        >
                          {plan.tier}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-base font-semibold">
                        {content.billing.currencySymbol}
                      </span>
                      <span className="text-5xl font-medium leading-none tracking-tight">
                        {price}
                      </span>
                      <span
                        className={`mb-1 text-xs ${
                          isActive ? "text-white/70" : "text-[#191932]/60"
                        }`}
                      >
                        {period}
                      </span>
                    </div>

                    {billingCycle === "yearly" && (
                      <p
                        className={`mt-1 text-xs ${
                          isActive ? "text-white/65" : "text-[#191932]/55"
                        }`}
                      >
                        {content.billing.yearlyBillingLabel}{" "}
                        {content.billing.currencySymbol}
                        {plan.yearlyTotal}
                        {content.billing.yearlyPeriodTotal}
                      </p>
                    )}

                    <p
                      className={`mt-3 min-h-8 text-sm leading-relaxed ${
                        isActive ? "text-white/75" : "text-[#191932]/70"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <div
                      className={`mt-3 border-t ${
                        isActive ? "border-white/10" : "border-[#191932]/10"
                      }`}
                    />

                    <ul className="mt-3 space-y-2.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-start gap-2 text-sm leading-snug ${
                            isActive ? "text-white/90" : "text-[#191932]"
                          }`}
                        >
                          <span
                            className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              isActive
                                ? "bg-[#c8f321] text-[#191932]"
                                : "bg-[#191932] text-white"
                            }`}
                          >
                            <FaCheck
                              aria-hidden="true"
                              className="text-[10px]"
                            />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center gap-2 px-5 pb-5 sm:px-6 sm:pb-6">
                    <Link
                      href={plan.actionHref}
                      onClick={(event) => event.stopPropagation()}
                      className="group flex min-w-0 flex-1 items-center gap-2"
                    >
                      <span
                        className={`flex h-11 flex-1 items-center justify-center rounded-full border px-3 text-xs font-semibold transition-colors ${
                          isActive
                            ? "border-[#c8f321] bg-[#c8f321] text-[#191932]"
                            : "border-[#191932]/70 text-[#191932] hover:border-[#c8f321] hover:bg-[#c8f321]"
                        }`}
                      >
                        {plan.actionLabel}
                      </span>
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive
                            ? "border border-[#c8f321] text-[#c8f321]"
                            : "bg-[#191932] text-white"
                        }`}
                      >
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
