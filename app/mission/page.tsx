import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import MissionVisionPage from "../component/section/mission/Mission";
import CtaBanner from "../component/homesection/CTABanner";

export default function MissionPage() {
  const { breadcrumb } = site.missionVision;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <MissionVisionPage />
      <CtaBanner/>
    </>
  );
}
