import siteData from "./site.json";

export type RawSiteData = typeof siteData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

export type HomeServiceHeaderData =
  typeof siteData.HomeServiceIndustries.sections.Header.variants.HomeServiceHeader1;
export type HomeServiceFooterData =
  typeof siteData.HomeServiceIndustries.sections.Footer.variants.HomeServiceFooter1;
export type HomeServiceBannerData =
  typeof siteData.HomeServiceIndustries.sections.Banner.variants.HomeServiceBanner1;
export type HomeServiceAboutPageData =
  typeof siteData.HomeServiceIndustries.sections.AboutPage.variants.HomeServiceAboutPage1;
export type HomeServiceServiceData =
  typeof siteData.HomeServiceIndustries.sections.Service.variants.HomeServiceService1;
export type HomeServiceHowWeWorkData =
  typeof siteData.HomeServiceIndustries.sections.HowWeWork.variants.HomeServiceHowWeWork1;
export type HomeServiceBlogData =
  typeof siteData.HomeServiceIndustries.sections.Blog.variants.HomeServiceBlog1;
export type HomeServiceTestimonialData =
  typeof siteData.HomeServiceIndustries.sections.Testimonial.variants.HomeServiceTestimonial1;
export type HomeServiceCtaBannerData =
  typeof siteData.HomeServiceIndustries.sections.CtaBanner.variants.HomeServiceCtaBanner1;
export type HomeServiceWhyChooseUsData =
  typeof siteData.HomeServiceIndustries.sections.WhyChooseUs.variants.HomeServiceWhyChooseUs1;
export type HomeServiceStatsBarData =
  typeof siteData.HomeServiceIndustries.sections.StatsBar.variants.HomeServiceStatsBar1;
export type HomeServiceMissionVisionData =
  typeof siteData.HomeServiceIndustries.sections.MissionVision.variants.HomeServiceMissionVision1;
export type HomeServiceFaqData =
  typeof siteData.HomeServiceIndustries.sections.Faq.variants.HomeServiceFaq1;
export type HomeServiceWorkGalleryData =
  typeof siteData.HomeServiceIndustries.sections.WorkGallery.variants.HomeServiceWorkGallery1;
export type HomeServiceTeamData =
  typeof siteData.HomeServiceIndustries.sections.Team.variants.HomeServiceTeam1;
export type HomeServiceContactData =
  typeof siteData.HomeServiceIndustries.sections.Contact.variants.HomeServiceContact1;
export type HomeServiceServiceEnquiryData =
  typeof siteData.HomeServiceIndustries.sections.ServiceEnquiry.variants.HomeServiceServiceEnquiry1;
export type HomeServicePricingData =
  typeof siteData.HomeServiceIndustries.sections.Pricing.variants.HomeServicePricing1;
export type HomeServiceLegalData =
  typeof siteData.HomeServiceIndustries.sections.Legal.variants.HomeServiceLegal1;
export type LegalPageData = HomeServiceLegalData[keyof HomeServiceLegalData];
export type HomeServiceThankYouData =
  typeof siteData.HomeServiceIndustries.sections.ThankYou.variants.HomeServiceThankYou1;
export type HomeServiceTeamDetailData =
  (typeof siteData.HomeServiceIndustries.sections.TeamDetails.variants.HomeServiceTeamDetails1.profiles)[number];
export type HomeServiceBlogDetailData =
  (typeof siteData.HomeServiceIndustries.sections.BlogDetails.variants.HomeServiceBlogDetails1.articles)[number];
export type HomeServiceServiceDetailData =
  (typeof siteData.HomeServiceIndustries.sections.ServiceDetails.variants.HomeServiceServiceDetails1.pages)[number];

const sec = siteData.HomeServiceIndustries.sections;

export const site = {
  icons: siteData.icons,
  header: sec.Header.variants.HomeServiceHeader1,
  footer: sec.Footer.variants.HomeServiceFooter1,
  banner: sec.Banner.variants.HomeServiceBanner1,
  aboutPage: sec.AboutPage.variants.HomeServiceAboutPage1,
  service: sec.Service.variants.HomeServiceService1,
  howWeWork: sec.HowWeWork.variants.HomeServiceHowWeWork1,
  blog: sec.Blog.variants.HomeServiceBlog1,
  testimonial: sec.Testimonial.variants.HomeServiceTestimonial1,
  ctaBanner: sec.CtaBanner.variants.HomeServiceCtaBanner1,
  whyChooseUs: sec.WhyChooseUs.variants.HomeServiceWhyChooseUs1,
  statsBar: sec.StatsBar.variants.HomeServiceStatsBar1,
  missionVision: sec.MissionVision.variants.HomeServiceMissionVision1,
  faq: sec.Faq.variants.HomeServiceFaq1,
  workGallery: sec.WorkGallery.variants.HomeServiceWorkGallery1,
  team: sec.Team.variants.HomeServiceTeam1,
  contact: sec.Contact.variants.HomeServiceContact1,
  serviceEnquiry: sec.ServiceEnquiry.variants.HomeServiceServiceEnquiry1,
  pricing: sec.Pricing.variants.HomeServicePricing1,
  legal: sec.Legal.variants.HomeServiceLegal1,
  thankYou: sec.ThankYou.variants.HomeServiceThankYou1,
  teamDetails: sec.TeamDetails.variants.HomeServiceTeamDetails1.profiles,
  teamDetailsLabels: sec.TeamDetails.variants.HomeServiceTeamDetails1.labels,
  teamDetailsLoading: sec.TeamDetails.variants.HomeServiceTeamDetails1.loadingLabel,
  blogDetails: sec.BlogDetails.variants.HomeServiceBlogDetails1.articles,
  blogDetailsLabels: sec.BlogDetails.variants.HomeServiceBlogDetails1.labels,
  serviceDetails: sec.ServiceDetails.variants.HomeServiceServiceDetails1.pages,
  serviceDetailsProcessLabel: sec.ServiceDetails.variants.HomeServiceServiceDetails1.processLabel,
  serviceDetailsLoading: sec.ServiceDetails.variants.HomeServiceServiceDetails1.loadingLabel,
};

export default siteData;