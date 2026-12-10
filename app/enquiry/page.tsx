import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import ServiceEnquiryPage from "../component/section/enquiry/Enquiry";

export default function EnquiryPage() {
  const { breadcrumb } = site.serviceEnquiry;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <ServiceEnquiryPage />
    </>
  );
}
