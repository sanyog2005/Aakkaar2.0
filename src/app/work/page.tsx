import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { WorkIndex } from "@/components/work-index";

export const metadata: Metadata = {
  title: "Work",
  description: "Residences in Moti Nagar, Sainik Vihar, and Pitampura, and an apartment at Starlight. New Delhi, 2023–2024.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Index"
        lines={["Four homes", "in New Delhi."]}
        lede="Residences in Moti Nagar, Sainik Vihar, and Pitampura, and an apartment at Starlight. Completed between 2023 and 2024."
      />
      <WorkIndex />
    </main>
  );
}
