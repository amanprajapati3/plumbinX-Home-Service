import { site } from "@/data";
import BreadcrumbBanner from "../component/common/BreadcrumbBanner";
import LegalPage from "../component/section/legal/Legal";

export default function RefundPolicyPage() {
  const content = site.legal.refund;
  const { breadcrumb } = content;

  return (
    <>
      <BreadcrumbBanner
        title={breadcrumb.title}
        current={breadcrumb.current}
        home={breadcrumb.home}
        image={breadcrumb.image}
      />
      <LegalPage data={content} />
    </>
  );
}
