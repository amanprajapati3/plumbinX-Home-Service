import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import About from "../component/homesection/Aboutus";
import WhyChooseUsPage from "../component/section/choose/Choose";
import MissionVisionPage from "../component/section/mission/Mission";

export default function AboutPage() {
  const { breadcrumb } = site.aboutPage;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <About hideButton />
      <WhyChooseUsPage />
      <MissionVisionPage />
    </>
  );
}
