import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Gallery | Kronos Autohaus Colombo",
  description:
    "Inside Kronos Autohaus — explore our service bays, EV diagnostic lab, downdraft paint booth, ceramic studio, and espresso lounge.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#f6f5f1] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="The Facility"
          title="Inside the"
          italicAccent="atelier."
          description="Architectural precision engineered around the vehicles we protect. Filter by department or tap any frame for an expanded studio view."
          className="mb-12"
        />
        <GalleryGrid />
      </div>
    </div>
  );
}
