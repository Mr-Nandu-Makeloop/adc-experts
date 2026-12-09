import React, { useState, useEffect } from "react";
import facilityEntrance from "../assets/facility-entrance.jpg";
import facilityWaitingArea from "../assets/facility-waiting-area.jpg";
import facilityBelongingsArea from "../assets/facility-belongings-area.jpg";
import facilityOsceRoom1 from "../assets/facility-osce-room-1.jpg";
import adcVicPark5 from "../assets/ADCVicPark-5.jpg";
import adcVicPark10 from "../assets/ADCVicPark-10.jpg";
import gallery1 from "../assets/gallery-1.jpg";
import gallery2 from "../assets/gallery-2.jpg";
import gallery3 from "../assets/gallery-3.jpg";
import gallery4 from "../assets/gallery-4.jpg";

export default function GalleryPage({ _onNavigate, _onOpenModal }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const GALLERY_ITEMS = [
    {
      id: 1,
      title: "Entrance – ADC Experts Premises",
      category: "premises",
      categoryLabel: "01 • Premises",
      desc: "Main entrance and access point to the ADC Experts training and simulation premises.",
      img: facilityEntrance,
      objectPosition: "center center",
    },
    {
      id: 2,
      title: "Waiting Area",
      category: "premises",
      categoryLabel: "02 • Premises",
      desc: "Dedicated waiting area for candidates attending training, assessment and simulation sessions.",
      img: facilityWaitingArea,
      objectPosition: "center 55%",
    },
    {
      id: 3,
      title: "Candidate Belongings Area",
      category: "premises",
      categoryLabel: "03 • Candidate Facilities",
      desc: "Designated secure area for candidates to store personal belongings during sessions.",
      img: facilityBelongingsArea,
      objectPosition: "center 60%",
    },
    {
      id: 4,
      title: "Candidate Lounge Area",
      category: "premises",
      categoryLabel: "04 • Candidate Facilities",
      desc: "Dedicated candidate lounge and preparation area providing a comfortable space for candidates before and between sessions.",
      img: gallery4,
      objectPosition: "center center",
    },
    {
      id: 5,
      title: "OSCE Room 1 – Communications",
      category: "osce",
      categoryLabel: "05 • OSCE Suites",
      desc: "Dedicated OSCE simulation room designed to replicate an examination-style clinical assessment environment.",
      img: facilityOsceRoom1,
      objectPosition: "center 62%",
    },
    {
      id: 6,
      title: "OSCE Room 2 – CPR & Syncope Simulation",
      category: "osce",
      categoryLabel: "06 • OSCE Suites",
      desc: "OSCE simulation room equipped with CPR and syncope manikins for emergency-management and medical-emergency scenario practice.",
      img: gallery2,
      objectPosition: "center center",
    },
    {
      id: 7,
      title: "OSCE Room 3 – Dental Chair, X-ray, LA & Extraction Simulation",
      category: "osce",
      categoryLabel: "07 • OSCE Suites",
      desc: "Clinical simulation room equipped with a dental chair and facilities for practising radiographic interpretation, local anaesthesia and extraction-related tasks using appropriate dental simulation equipment/manikins.",
      img: gallery1,
      objectPosition: "center center",
    },
    {
      id: 8,
      title: "Simulation Area",
      category: "simulation",
      categoryLabel: "08 • Simulation Lab",
      desc: "Dedicated practical simulation area for hands-on clinical and technical task preparation.",
      img: adcVicPark10,
      objectPosition: "center center",
    },
    {
      id: 9,
      title: "Technical Task Stations",
      category: "simulation",
      categoryLabel: "09 • Simulation Lab",
      desc: "Individual stations arranged for specific ADC Part 2 technical tasks, allowing candidates to practise individual procedures in a structured examination-style environment.",
      img: adcVicPark5,
      objectPosition: "center 58%",
    },
    {
      id: 10,
      title: "Library & Learning Resources",
      category: "resources",
      categoryLabel: "10 • Learning Resources",
      desc: "Candidate access to a dedicated library and learning-resource area containing materials to support ADC Part 2 preparation, revision and self-directed learning.",
      img: gallery3,
      objectPosition: "center center",
    },
  ];

  const FILTER_TABS = [
    { id: "all", label: "All Photos" },
    { id: "premises", label: "Premises & Lounge" },
    { id: "osce", label: "OSCE Suites" },
    { id: "simulation", label: "Simulation & Stations" },
    { id: "resources", label: "Learning Resources" },
  ];

  const filteredItems =
    activeFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  // Keyboard navigation for lightbox
  useEffect(() => {
    function handleKeyDown(e) {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === 0 ? filteredItems.length - 1 : prev - 1,
        );
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div className="gallery-page">
      {/* ------------------------------------------------------------------
          1. HERO INTRO
          ------------------------------------------------------------------ */}
      <section className="gallery-hero-section">
        <div className="container">
          <div className="gallery-hero-content text-center">
            <span className="gallery-eyebrow">ADC EXPERTS PERTH CENTRE</span>
            <h1 className="gallery-hero-title">
              Our Training Facilities{" "}
              <span className="text-terracotta">in Action</span>
            </h1>
            <p className="gallery-hero-lead">
              Take an interactive tour inside our purpose-built Perth clinical
              simulation centre, designed specifically to replicate the
              Australian Dental Council examination environment.
            </p>

            {/* Filter Pills */}
            <div className="gallery-filter-bar">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`gallery-filter-btn ${activeFilter === tab.id ? "active" : ""}`}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          2. GALLERY GRID
          ------------------------------------------------------------------ */}
      <section className="gallery-grid-section">
        <div className="container">
          <div className="gallery-photo-grid">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="gallery-card"
                onClick={() => setLightboxIndex(idx)}
                role="button"
                tabIndex={0}
                aria-label={`View ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setLightboxIndex(idx);
                }}
              >
                <div className="gallery-card-img-wrap">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="gallery-card-img"
                    style={
                      item.objectPosition
                        ? { objectPosition: item.objectPosition }
                        : undefined
                    }
                    loading="lazy"
                  />
                  <div className="gallery-card-overlay">
                    <span className="gallery-zoom-badge">
                      🔍 View Full Image
                    </span>
                  </div>
                </div>
                <div className="gallery-card-info">
                  <span className="gallery-item-category">
                    {item.categoryLabel}
                  </span>
                  <h3 className="gallery-item-title">{item.title}</h3>
                  <p className="gallery-item-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="gallery-empty-state text-center">
              <p>No photos found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------
          3. FULLSCREEN LIGHTBOX MODAL
          ------------------------------------------------------------------ */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          className="gallery-lightbox-overlay"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div
            className="gallery-lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
            >
              ✕
            </button>

            <button
              type="button"
              className="gallery-lightbox-nav prev"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === 0 ? filteredItems.length - 1 : prev - 1,
                )
              }
              aria-label="Previous photo"
            >
              ‹
            </button>

            <button
              type="button"
              className="gallery-lightbox-nav next"
              onClick={() =>
                setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
              }
              aria-label="Next photo"
            >
              ›
            </button>

            <div className="gallery-lightbox-media">
              <img
                src={filteredItems[lightboxIndex].img}
                alt={filteredItems[lightboxIndex].title}
                className="gallery-lightbox-img"
              />
            </div>

            <div className="gallery-lightbox-caption">
              <span className="gallery-lightbox-badge">
                {filteredItems[lightboxIndex].categoryLabel} •{" "}
                {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <h3 className="gallery-lightbox-title">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="gallery-lightbox-desc">
                {filteredItems[lightboxIndex].desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
