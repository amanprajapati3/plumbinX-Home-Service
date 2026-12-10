import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import StatsBar from "../component/common/Stats";
import WhyChooseUsPage from "../component/section/choose/Choose";
import CtaBanner from "../component/homesection/CTABanner";


export default function Choose(){
    const { breadcrumb } = site.whyChooseUs;
    return(
        <>
              <BreadcrumbBanner
                title={breadcrumb.title}
                current={breadcrumb.current}
                home={breadcrumb.home}
                image={breadcrumb.image}
              />
              <WhyChooseUsPage/>
              <StatsBar/>
              <CtaBanner/>
        </>
    )
}