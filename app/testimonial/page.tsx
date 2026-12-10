import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import Testimonial from "../component/homesection/Testimonial";

export default function TestimonialPage() {
  const { breadcrumb } = site.testimonial;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <Testimonial layout="grid" />
    </>
  );
}
