import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";

const cats = ["ALL", "HAIR", "COLOUR", "BRIDAL", "SKIN", "NAILS"];

const galleryItems = [
  { name: "Signature Cut", category: "HAIR" },
  { name: "Warm Blonde", category: "COLOUR" },
  { name: "Soft Glam", category: "BRIDAL" },
  { name: "Glass Glow", category: "SKIN" },
  { name: "Minimal Art", category: "NAILS" },
  { name: "Editorial Hair", category: "HAIR" },
  { name: "Dimensional Colour", category: "COLOUR" },
  { name: "Classic Bridal", category: "BRIDAL" },
  { name: "Studio Beauty", category: "SKIN" },
  { name: "Chrome Nails", category: "NAILS" },
  { name: "Texture Hair", category: "HAIR" },
  { name: "Skin Ritual", category: "SKIN" },
];

export default function Gallery() {
  const [activeCat, setActiveCat] = useState("ALL");

  const filteredItems =
    activeCat === "ALL"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCat);

  return (
    <>
      <section className="page-hero compact">
        <div className="eyebrow">THE LOOKBOOK</div>

        <h1>
          Our work,
          <br />
          <i>your inspiration.</i>
        </h1>

        <p>A living archive of LUXE artists, clients and moments.</p>
      </section>

      <section className="section gallery-page">
        {/* FILTERS */}
        <div className="filters">
          {cats.map((cat) => (
            <button
              key={cat}
              className={activeCat === cat ? "active" : ""}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GALLERY */}
        <div className="gallery-grid">
          {filteredItems.map((item, i) => (
            <Reveal
              key={`${item.category}-${item.name}`}
              className="gallery-reveal w-[100px] min-h-[100px]"
            >
              <div className={`gallery-shot gs${i % 8}`}>
                <div className="gallery-shot-content">
                  <small>{String(i + 1).padStart(2, "0")}</small>

                  <div>
                    <span>{item.category}</span>
                    <b>{item.name}</b>
                  </div>

                  <ArrowUpRight size={15} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredItems.length === 0 && (
          <div className="gallery-empty">No work found for this category.</div>
        )}
      </section>
    </>
  );
}
