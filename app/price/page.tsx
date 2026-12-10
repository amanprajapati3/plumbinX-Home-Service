import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import PricePageSection from "../component/section/price/Price";
import CtaBanner from "../component/homesection/CTABanner";

export default function PricePage() {
  const { breadcrumb } = site.pricing;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <PricePageSection />
      <CtaBanner/>
    </>
  );
}
