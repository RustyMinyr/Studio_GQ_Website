"use client";

import { useEffect, useRef } from "react";

type StudioVideoProps = {
  film: "tour" | "overview";
  className: string;
  inDialog?: boolean;
};

export function StudioVideo({ film, className, inDialog = false }: StudioVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const poster = film === "tour"
    ? "/images/gallery/studio-gq-tour-poster.jpg"
    : "/images/gallery/studio-gq-video-poster.jpg";

  useEffect(() => {
    const video = ref.current;
    if (!video || inDialog) return;
    function prepare() {
      if (!video) return;
      video.poster = poster;
      video.preload = "metadata";
    }
    if (!("IntersectionObserver" in window)) {
      prepare();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        prepare();
        observer.disconnect();
      }
    }, { rootMargin: "320px" });
    observer.observe(video);
    return () => observer.disconnect();
  }, [inDialog, poster]);

  return (
    <video
      ref={ref}
      className={className}
      controls
      playsInline
      preload="none"
      aria-label={film === "tour" ? "Studio GQ tour" : "Studio GQ overview video"}
    >
      <source media="(max-width: 767px)" src={`/videos/studio-gq-${film}-mobile.mp4`} type="video/mp4" />
      <source src={`/videos/studio-gq-${film}.mp4`} type="video/mp4" />
      <a href={`/videos/studio-gq-${film}.mp4`}>Watch the Studio GQ {film}</a>
    </video>
  );
}
