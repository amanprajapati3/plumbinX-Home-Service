import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import FaqPageSection from "../component/section/faq/Faq";
import CtaBanner from "../component/homesection/CTABanner";

export default function FaqPage() {
  const { breadcrumb } = site.faq;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <FaqPageSection />
      <CtaBanner/>
    </>
  );
}
