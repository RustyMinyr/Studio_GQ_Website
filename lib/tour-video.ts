import { siteUrl } from "./site-content";

export const tourVideo = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${siteUrl}/studio-tour#video`,
  url: `${siteUrl}/studio-tour`,
  name: "Studio GQ Tour",
  description:
    "Tour Studio GQ's film, video, photography, podcast and greenscreen production space in Gqeberha | Port Elizabeth, Eastern Cape.",
  thumbnailUrl: `${siteUrl}/images/gallery/studio-gq-tour-poster.jpg`,
  uploadDate: "2026-07-17T00:02:34+02:00",
  duration: "PT2M6S",
  contentUrl: `${siteUrl}/videos/studio-gq-tour.mp4`,
  inLanguage: "en-ZA",
  isFamilyFriendly: true,
  publisher: {
    "@type": "Organization",
    "@id": `${siteUrl}/#studio`,
    name: "Studio GQ",
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/logos/studio-gq-black.png`,
    },
  },
  potentialAction: {
    "@type": "WatchAction",
    target: `${siteUrl}/studio-tour`,
  },
};
