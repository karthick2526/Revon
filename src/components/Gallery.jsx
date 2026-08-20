import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import "./Gallery.css";

const galleryImages = [
 
  "/images/gallery/f1.png",
   "/images/gallery/f2.png",
  "/images/gallery/f3.png",
  "/images/gallery/f4.png",
  "/images/gallery/f5.png",
  "/images/gallery/f6.png",
 
  "/images/gallery/b1.png",
   "/images/gallery/b2.jpeg",
  "/images/gallery/b3.png",
  "/images/gallery/b4.png",
  "/images/gallery/b5.jpeg",
  "/images/gallery/b6.jpeg",
  
  "/images/gallery/a1.jpeg",
  "/images/gallery/a2.jpeg",
  "/images/gallery/a3.jpeg",
  "/images/gallery/a4.jpeg",
  "/images/gallery/a5.jpeg",
  "/images/gallery/a6.jpeg",
  
  "/images/gallery/m1.jpeg",
  "/images/gallery/m2.jpeg",
  "/images/gallery/m3.jpeg",
  "/images/gallery/m4.jpeg",
  "/images/gallery/m5.jpeg",
  "/images/gallery/m6.jpeg",

];

function Gallery() {
  const [showAll, setShowAll] = useState(false);

  const visibleImages = showAll
    ? galleryImages
    : galleryImages.slice(0, 12);

  return (
    <section className="gallery-section">
      <p className="gallery-subtitle">GALLERY</p>
      <h2 className="gallery-title">LUXURY GALLERY</h2>

      <div className="gallery-grid">
        {visibleImages.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </div>

      <div className="gallery-btn-wrap">
        <button
          className="gallery-btn"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "HIDE GALLERY" : "VIEW ALL GALLERY"}
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
}



export default Gallery;