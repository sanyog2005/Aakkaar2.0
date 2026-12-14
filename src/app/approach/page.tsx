import type { Metadata } from "next";
import { ApproachStage } from "@/components/approach-stage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How a Delhi home is designed and built",
  description: `${site.approach.lede} Consultation, concept, construction, and a final walkthrough.`,
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <main>
      <ApproachStage
        lines={site.approach.lines}
        lede={site.approach.lede}
        chapters={site.approach.chapters}
        images={site.approach.images}
      />
    </main>
  );
}
