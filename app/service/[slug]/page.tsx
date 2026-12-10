import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { site, type HomeServiceServiceDetailData } from "@/data";
import BreadcrumbBanner from "@/app/component/common/BreadcrumbBanner";

type ServiceDetailSection = HomeServiceServiceDetailData["sections"][number];
type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return site.serviceDetails.map((service) => ({ slug: service.slug }));
}

function renderServiceSection(section: ServiceDetailSection) {
  const image = (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div
        aria-hidden="true"
        className={`absolute h-2/5 w-3/5 rounded-3xl bg-[#c8f321] ${
          section.imageSide === "left"
            ? "-bottom-2 left-0"
            : "-right-2 top-0"
        }`}
      />
      <div className="relative aspect-[4/3.2] overflow-hidden rounded-3xl bg-[#f3f5f6]">
        <img
          src={section.image}
          alt={section.imageAlt}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );

  const copy = (
    <div className="py-2">
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#083f61]">
        <span aria-hidden="true" className="h-1 w-8 bg-[#c8f321]" />
        {section.eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-semibold leading-tight text-[#191932] sm:text-3xl">
        {section.title}
      </h2>
      <div className="mt-4 space-y-3">
        {section.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm leading-7 text-[#191932]/75 sm:text-[15px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
      {section.points.length > 0 && (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {section.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-sm leading-6 text-[#191932]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#c8f321]"
              />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <section
      key={section.title}
      className="grid items-center gap-7 md:gap-10 lg:grid-cols-2 lg:gap-14"
    >
      {section.imageSide === "left" ? image : copy}
      {section.imageSide === "left" ? copy : image}
    </section>
  );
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
      <div className="mx-auto max-w-[1320px] px-4 pb-12 pt-10 sm:px-6 sm:pt-12 md:pb-16">
        <section className="grid items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div>
            <Link
              href="/service"
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#191932]"
            >
              {detail.eyebrow}
            </Link>
            <h1 className="max-w-[520px] text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[50px]">
              {service.title}
            </h1>
            <span
              aria-hidden="true"
              className="mt-4 block h-1 w-14 rounded-full bg-[#c8f321]"
            />
            <p className="mt-4 max-w-[500px] text-sm leading-7 text-[#191932]/75 sm:text-base">
              {detail.intro}
            </p>
            <Link
              href="/enquiry"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#191932] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c8f321] hover:text-[#191932]"
            >
              Book this service
              <FiArrowUpRight aria-hidden="true" className="text-base" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-[700px]">
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-2 h-3/5 w-3/5 rounded-[32px] bg-[#c8f321]"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#f3f5f6]">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20">
          {detail.sections.map((section) => renderServiceSection(section))}
        </div>

        <section className="mt-14 flex flex-col gap-5 rounded-3xl bg-[#191932] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8 md:mt-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c8f321]">
              Need a hand?
            </p>
            <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
              Let our team take care of your plumbing.
            </h2>
          </div>
          <Link
            href="/enquiry"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#c8f321] px-6 py-3 text-sm font-semibold text-[#191932] transition-colors hover:bg-white"
          >
            Request a visit
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </section>
      </div>
      </main>
    </>
  );
}
