import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import TeamPageSection from "../component/section/team/Team";

export default function TeamPage() {
  const { breadcrumb } = site.team;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <TeamPageSection />
    </>
  );
}
