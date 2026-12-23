import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import {
  businessSchema,
  graph,
  pageMetadata,
  websiteSchema,
} from "@/content/seo";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: site.seo.title,
  description: site.seo.description,
});

export default function Page() {
  return (
    <>
      <JsonLd data={graph(websiteSchema(), businessSchema())} />
      <LandingPage />
    </>
  );
}
