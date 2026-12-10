import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import Blog from "../component/homesection/Blog";

export default function BlogPage() {
  const { breadcrumb } = site.blog;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <Blog showExcerpt />
      
    </>
  );
}
