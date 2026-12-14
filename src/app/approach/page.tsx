import type { Metadata } from "next";
import { ApproachStage } from "@/components/approach-stage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Approach",
  description: site.approach.lede,
};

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
