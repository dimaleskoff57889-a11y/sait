import { site, has } from "@/content/site";
import { CompanyConveyor } from "./CompanyConveyor";

export function PartnersTicker() {
  if (!has(site.partners)) return null;

  return <CompanyConveyor partners={site.partners} />;
}
