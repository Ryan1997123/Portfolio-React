import { X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import photography from "../data/site/photography.js";
import { SiteShell } from "../components/site-shell";
import { RiseTitle } from "../components/motion";
import "./photography-page.css";

function PhotographyGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!selectedPhoto) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus?.();
    };
  }, [selectedPhoto]);

  return (
    <section
      className="photo-gallery"
      aria-labelledby="photography-gallery-title"
    >
      <div className="photo-gallery-heading">
        <span>ALL PHOTOS / 2026</span>
        <h2 id="photography-gallery-title">MY BEST SHOTS <sup>{photography.length}</sup></h2>
      </div>
      <div className="photo-grid">
        {photography.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className="photo-card"
            onClick={() => setSelectedPhoto(photo)}
            aria-label={`${photo.label}, view full-size photo`}
          >
            <img src={photo.image} alt="" loading="lazy" decoding="async" />
            <span className="photo-card-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="photo-card-label">{photo.label}</span>
          </button>
        ))}
      </div>
      {selectedPhoto && (
          <div
            className="photo-lightbox-backdrop"
            onClick={() => setSelectedPhoto(null)}
            role="presentation"
          >
            <div
              className="photo-lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby="photography-lightbox-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                className="photo-lightbox-close"
                type="button"
                aria-label="Close photo"
                onClick={() => setSelectedPhoto(null)}
              >
                <X size={22} weight="bold" aria-hidden="true" />
              </button>
              <img src={selectedPhoto.image} alt={selectedPhoto.label} />
              <p id="photography-lightbox-title">{selectedPhoto.label}</p>
            </div>
          </div>
      )}
    </section>
  );
}

export function PhotographyPage() {
  return (
    <SiteShell>
      <div className="site-container photography-page">
        <header className="photography-intro">
          <p>PHOTOGRAPHY</p>
          <RiseTitle lines="Photographs by Ryan" />
          <p>Photos I have taken along the way, from places I have visited to details I did not want to forget.</p>
        </header>
        <PhotographyGallery />
      </div>
    </SiteShell>
  );
}