import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import WorkGalleryPage from "../component/section/gallery/Gallery";

export default function GalleryPage() {
  const { breadcrumb } = site.workGallery;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <WorkGalleryPage />
    </>
  );
}
