"use client";

import { useRef } from "react";
import { StudioVideo } from "./StudioVideo";

export function StudioTourDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openTour() {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    const video = dialog.querySelector("video");
    if (!video) return;
    video.poster = "/images/gallery/studio-gq-tour-poster.jpg";
    void video.play().catch(() => {
      // Native controls remain available when autoplay is blocked.
    });
  }

  function closeTour() {
    dialogRef.current?.querySelector("video")?.pause();
    dialogRef.current?.close();
  }

  function resetTour() {
    const video = dialogRef.current?.querySelector("video");
    if (!video) return;

    video.pause();
    video.currentTime = 0;
  }

  return (
    <>
      <button
        type="button"
        className="arrow-link arrow-link--outline-light"
        onClick={openTour}
      >
        <span>Watch tour video</span>
        <span aria-hidden="true" className="arrow-link__arrow">
          {"\u2192"}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="studio-tour-dialog-title"
        className="studio-tour-dialog"
        onClose={resetTour}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeTour();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          closeTour();
        }}
      >
        <div className="studio-tour-dialog__panel">
          <div className="studio-tour-dialog__header">
            <h2 id="studio-tour-dialog-title">Studio GQ tour</h2>
            <button
              type="button"
              aria-label="Close tour video"
              autoFocus
              className="studio-tour-dialog__close"
              onClick={closeTour}
            >
              <span aria-hidden="true">{"\u00d7"}</span>
            </button>
          </div>

          <StudioVideo film="tour" className="studio-tour-dialog__video" inDialog />
        </div>
      </dialog>
    </>
  );
}
