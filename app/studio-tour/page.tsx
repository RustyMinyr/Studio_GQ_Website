import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { StudioVideo } from "@/components/home/StudioVideo";
import { tourVideo } from "@/lib/tour-video";

const title = "Video Tour of Our Gqeberha Studio";
const description = "Watch a two-minute tour of Studio GQ in Fairview, Gqeberha. Explore the space before booking a film, photography or podcast session.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: tourVideo.url },
  openGraph: {
    type: "video.other",
    title,
    description,
    url: tourVideo.url,
    images: [tourVideo.thumbnailUrl],
    videos: [{ url: tourVideo.contentUrl, type: "video/mp4", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [tourVideo.thumbnailUrl] },
};

export default function StudioTourPage() {
  return (
    <main className="bg-[#050505] pb-20 pt-28 text-white">
      <div className="site-container">
        <h1 className="mb-6 text-4xl tracking-tight sm:text-5xl">Studio GQ video tour</h1>
        <StudioVideo film="tour" className="aspect-video max-h-[65svh] w-full bg-black" />
        <p className="my-6 max-w-2xl leading-7 text-white/80">
          Explore our 120 m² studio in Fairview, Gqeberha (Port Elizabeth).
          There are 60 m² downstairs and 60 m² upstairs. Visits are by appointment.
          Planning a shoot on the infinity curve or recording a podcast? Tell us
          how many people are coming and what you need on set when you request a date.
        </p>
        <ArrowLink href="/booking" variant="light">Check availability</ArrowLink>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tourVideo) }} />
    </main>
  );
}
