import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import Service from "../component/homesection/Services";
import CtaBanner from "../component/homesection/CTABanner";

export default function ServicePage() {
  const { breadcrumb } = site.service;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <Service />
      <CtaBanner/>
    </>
  );
}
