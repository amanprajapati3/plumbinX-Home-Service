import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import ContactPageSection from "../component/section/contact/Contact";

export default function ContactUsPage() {
  const { breadcrumb } = site.contact;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <ContactPageSection />
    </>
  );
}
