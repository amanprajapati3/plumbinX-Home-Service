import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaCalendarAlt, FaClock } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { site } from "@/data";
import BreadcrumbBanner from "../../component/common/BreadcrumbBanner";
import CtaBanner from "@/app/component/homesection/CTABanner";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return site.blogDetails.map((article) => ({ slug: article.slug }));
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-[55vh] bg-white px-4 pt-28 text-[#191932]">
          <div
            className="mx-auto max-w-[1300px] animate-pulse space-y-6"
            role="status"
          >
            <div className="h-6 w-36 rounded-full bg-[#f3f5f6]" />
            <div className="h-12 w-3/4 rounded-2xl bg-[#f3f5f6]" />
            <div className="aspect-[16/7] w-full rounded-3xl bg-[#f3f5f6]" />
          </div>
        </main>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = site.blogDetails.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const recentPosts = site.blog.posts
    .filter((item) => item.slug !== article.slug)
    .slice(0, 5);

  return (
    <>
      <main className="bg-white text-[#191932]">
        <BreadcrumbBanner
          title={article.breadcrumb.title}
          current={article.breadcrumb.current}
          home={article.breadcrumb.home}
          parent={article.breadcrumb.parent}
          image={article.breadcrumb.image}
        />

        <article className="mx-auto w-full max-w-[1300px] px-4 pb-14 pt-10 sm:px-6 sm:pt-14 md:pb-20 lg:px-8">
          {/* Editorial Header */}
          <header className="mx-auto max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8f321] px-3.5 py-1 text-[#191932]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#191932]" />
                {article.category}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#191932]/10 bg-[#f8f9fa] px-3.5 py-1 text-[#191932]/75">
                <FaCalendarAlt
                  aria-hidden="true"
                  className="text-[11px] text-[#191932]"
                />
                <time>{article.publishedAt}</time>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#191932]/10 bg-[#f8f9fa] px-3.5 py-1 text-[#191932]/75">
                <FaClock
                  aria-hidden="true"
                  className="text-[11px] text-[#191932]"
                />
                <span>{article.readTime}</span>
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-[#191932] sm:text-4xl lg:text-[48px]">
              {article.title}
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#191932]/75 sm:text-lg sm:leading-8">
              {article.intro}
            </p>
          </header>

          {/* Featured Hero Image */}
          <div className="relative mt-9 overflow-hidden rounded-[28px] border border-[#191932]/10 bg-[#f6f7f9] shadow-sm sm:mt-11">
            <div className="relative aspect-[16/8.5] w-full sm:aspect-[16/7.2]">
              <Image
                src={article.heroImage}
                alt={article.heroAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Main Content + Sticky Section Navigator */}
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
            {/* Article Sections */}
            <div className="space-y-8 sm:space-y-10">
              {article.sections.map((section, index) => {
                const stepNumber = String(index + 1).padStart(2, "0");
                const isReversed = index % 2 === 1;

                return (
                  <section
                    key={section.heading}
                    id={`section-${index + 1}`}
                    className="scroll-mt-28 rounded-3xl border border-[#191932]/10 bg-[#fcfcfd] p-6 transition-all duration-300 hover:border-[#c8f321] hover:shadow-sm sm:p-8"
                  >
                    <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
                      <div
                        className={`md:col-span-7 ${
                          isReversed ? "md:order-2" : "md:order-1"
                        }`}
                      >
                        <span className="inline-flex h-7 w-9 items-center justify-center rounded-full bg-[#191932] text-xs font-bold text-[#c8f321]">
                          {stepNumber}
                        </span>

                        <h2 className="mt-3.5 text-xl font-bold leading-snug tracking-tight text-[#191932] sm:text-2xl">
                          {section.heading}
                        </h2>

                        <div className="mt-3 space-y-3">
                          {section.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="text-[15px] leading-7 text-[#191932]/75 sm:text-base sm:leading-8"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`md:col-span-5 ${
                          isReversed ? "md:order-1" : "md:order-2"
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#191932]/10 bg-[#f3f5f6]">
                          <Image
                            src={section.image}
                            alt={section.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Sticky Recent Posts */}
            <aside className="lg:sticky lg:top-28">
              <div className="group/card relative overflow-hidden rounded-[28px] border border-[#191932]/10 bg-[#fcfcfd] p-4 shadow-[0_14px_34px_-20px_rgba(25,25,50,0.25)] transition-all duration-300 hover:border-[#191932]/20 hover:shadow-[0_20px_42px_-20px_rgba(25,25,50,0.3)] sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3 px-1">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-[#191932]">
                      Recent Posts
                    </h2>
                    <span className="mt-1.5 block h-1.5 w-12 rounded-full bg-[#c8f321] transition-all duration-300 group-hover/card:w-20" />
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#191932] text-[#c8f321]">
                    <FaClock aria-hidden="true" className="text-sm" />
                  </span>
                </div>

                <div className="space-y-2.5">
                  {recentPosts.map((related) => (
                    <Link
                      key={related.id}
                      href={`/blog/${related.slug}`}
                      className="group/item flex items-center gap-3 overflow-hidden rounded-2xl border border-[#191932]/8 bg-white p-2.5 transition-all duration-300 hover:translate-x-1 hover:border-[#c8f321] hover:shadow-sm"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f3f5f6]">
                        <Image
                          src={related.image}
                          alt={related.title}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 group-hover/item:scale-110"
                        />
                        <span className="absolute inset-0 bg-[#191932]/0 transition-colors duration-300 group-hover/item:bg-[#191932]/20" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#191932]/85 transition-colors duration-300 group-hover/item:text-[#191932]">
                          {related.title}
                        </h3>
                        <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#191932]/50">
                          Read Article
                        </span>
                      </div>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#191932]/40 transition-all duration-300 group-hover/item:bg-[#c8f321] group-hover/item:text-[#191932]">
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="text-sm transition-transform duration-300 group-hover/item:rotate-45"
                        />
                      </span>
                    </Link>
                  ))}
                </div>

                <Link
                  href={site.blog.viewAll.href}
                  className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-[#191932] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#c8f321] hover:text-[#191932]"
                >
                  {site.blog.viewAll.label}
                  <FiArrowUpRight aria-hidden="true" className="text-sm" />
                </Link>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <CtaBanner />
    </>
  );
}
