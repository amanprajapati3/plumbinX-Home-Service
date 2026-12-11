import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  FaEnvelope,
  FaFacebookF,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { site } from "@/data";
import BreadcrumbBanner from "../../component/common/BreadcrumbBanner";

type TeamMemberPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return site.team.members.map((member) => ({ slug: member.id }));
}

export default function TeamMemberPage({ params }: TeamMemberPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-[55vh] bg-white px-4 pt-28 text-[#191932]">
          <div className="mx-auto max-w-[1300px]" role="status">
            Loading team profile...
          </div>
        </main>
      }
    >
      <TeamMemberContent params={params} />
    </Suspense>
  );
}

async function TeamMemberContent({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const member = site.team.members.find((item) => item.id === slug);
  const profile = site.teamDetails.find((item) => item.id === slug);

  if (!member || !profile) {
    notFound();
  }

  return (
    <main className="bg-white text-[#191932]">
      <BreadcrumbBanner
        title={profile.breadcrumb.title}
        current={profile.breadcrumb.current}
        home={profile.breadcrumb.home}
        parent={profile.breadcrumb.parent}
        image={profile.breadcrumb.image}
      />
      <section className="px-4 pb-12 pt-10 sm:px-6 sm:pt-14 md:pb-16 lg:px-8">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid items-center gap-9 md:grid-cols-[0.84fr_1.16fr] md:gap-12 lg:gap-16">
            <div className="relative mx-auto w-full max-w-[460px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-2.5 left-0 h-2/5 w-3/5 rounded-3xl bg-[#c8f321]"
              />
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-3xl bg-[#f3f5f6]">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
              <span className="absolute bottom-4 left-4 rounded-full bg-[#c8f321] px-4 py-2 text-xs font-bold text-[#191932] shadow-sm sm:text-sm">
                {member.experience} Experience
              </span>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#c8f321] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#191932]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#191932]"
                />
                Our Team
              </span>

              <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]">
                {member.name}
              </h1>
              <p className="mt-2.5 text-lg font-semibold text-[#191932]/75 sm:text-xl">
                {member.role}
              </p>
              <p className="mt-4 max-w-[680px] text-base leading-8 text-[#191932]/75 sm:text-[17px]">
                {profile.summary}
              </p>

              <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                <a
                  href={member.phone}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#f6f8ef] p-4 transition-colors hover:bg-[#edf3d9]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c8f321]">
                    <FaPhoneAlt aria-hidden="true" className="text-base" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#191932]/55">
                      Call
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold text-[#191932] sm:text-[15px]">
                      {member.phone.replace("tel:", "")}
                    </span>
                  </span>
                </a>

                <a
                  href={member.email}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#f6f8ef] p-4 transition-colors hover:bg-[#edf3d9]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c8f321]">
                    <FaEnvelope aria-hidden="true" className="text-base" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#191932]/55">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold text-[#191932] sm:text-[15px]">
                      {member.email.replace("mailto:", "")}
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl bg-[#f6f8ef] p-4 sm:col-span-2">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c8f321]">
                    <FaMapMarkerAlt aria-hidden="true" className="text-base" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#191932]/55">
                      Location
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#191932] sm:text-[15px]">
                      {member.location}
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={member.socialUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on Facebook`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] text-[#191932] transition-colors hover:bg-[#c8f321]"
                >
                  <FaFacebookF aria-hidden="true" className="text-base" />
                </a>
                <a
                  href={member.email}
                  aria-label={`Email ${member.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] text-[#191932] transition-colors hover:bg-[#c8f321]"
                >
                  <FaEnvelope aria-hidden="true" className="text-base" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-10 border-t border-[#191932]/10 pt-10 md:grid-cols-[1.25fr_0.75fr] md:gap-14 md:pt-12">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#191932] sm:text-sm">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#c8f321]"
                />
                About {member.name.split(" ")[0]}
              </p>
              <h2 className="mt-2.5 text-2xl font-bold leading-tight sm:text-3xl lg:text-[36px]">
                {profile.aboutTitle}
              </h2>
              <div className="mt-5 space-y-4">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[740px] text-base leading-8 text-[#191932]/75 sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-6 font-serif text-2xl italic text-[#191932]/75 sm:text-3xl">
                {member.name}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 md:grid-cols-1">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group flex items-center gap-4 rounded-2xl border border-[#191932]/10 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#c8f321] hover:bg-[#f3fdcb] hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 rounded-sm bg-[#c8f321] transition-all duration-300 ease-out group-hover:scale-125 group-hover:rotate-45 group-hover:rounded-full group-hover:bg-[#191932]"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-[#191932]/60 transition-colors duration-300 group-hover:text-[#191932]/80 sm:text-sm">
                      {stat.label}
                    </dt>
                    <dd className="mt-0.5 text-xl font-bold text-[#191932] transition-transform duration-300 ease-out group-hover:translate-x-0.5 sm:text-2xl">
                      {stat.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
