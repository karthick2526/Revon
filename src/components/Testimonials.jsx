import { useState, useEffect } from "react";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import "./Testimonials.css";

const slides = [
  {
    image: "/images/test/f.jfif",
    title: "WE DON'T JUST SELL CARS.",
    highlight: "WE DELIVER DREAMS.",
  },
  {
    image: "/images/test/l.jfif",
    title: "OWN THE ROAD.",
    highlight: "LIVE THE LEGEND.",
  },
  {
    image: "/images/test/b.jfif",
    title: "EXPERIENCE SPEED.",
    highlight: "EMBRACE LUXURY.",
  },
];

const reviews = [
  {
    text: "Professional service and an amazing Ferrari collection. The buying experience was seamless.",
    author: "Luxury Car Collector",
  },
  {
    text: "Found my dream Lamborghini through Seven Car Lounge.",
    author: "Business Executive",
  },
  {
    text: "Excellent support from inquiry to vehicle delivery.",
    author: "Supercar Enthusiast",
  },
  {
    text: "Outstanding showroom and premium customer support.",
    author: "CEO",
  },
  {
    text: "The best luxury car buying experience I've ever had.",
    author: "Entrepreneur",
  },
  {
    text: "Highly recommended for exotic car lovers.",
    author: "Car Enthusiast",
  },
];

function Testimonial() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);

  const nextSlide = () => {
    setSlideIndex((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );

    setReviewIndex((prev) =>
      prev >= reviews.length - 3 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setSlideIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );

    setReviewIndex((prev) =>
      prev === 0 ? reviews.length - 3 : prev - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="testimonial"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0,0,0,0.82),
            rgba(0,0,0,0.82)
          ),
          url(${slides[slideIndex].image})
        `,
      }}
    >
      <button className="nav-btn left" onClick={prevSlide}>
        <FaChevronLeft />
      </button>

      <div className="quote-box">
        <span className="sub-heading">
          CARS WE LOVE
        </span>

        <h2>
          {slides[slideIndex].title}
          <br />
          <span>
            {slides[slideIndex].highlight}
          </span>
        </h2>
      </div>

      <div className="reviews-container">
        {reviews
          .slice(reviewIndex, reviewIndex + 3)
          .map((review, index) => (
            <div className="review-card" key={index}>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p>{review.text}</p>

              <h4>{review.author}</h4>
            </div>
          ))}
      </div>

      <button className="nav-btn right" onClick={nextSlide}>
        <FaChevronRight />
      </button>

      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={
              slideIndex === index
                ? "dot active"
                : "dot"
            }
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonial;