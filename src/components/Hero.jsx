import { useState, useEffect } from "react";
import "./Hero.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    image: "/images/bg1.jfif",
    subtitle: "BUILT FOR PASSION",
    title: "FERRARI",
    description: "DRIVE BEYOND LIMITS"
  },
  {
    image: "/images/bg2.jpg",
    subtitle: "POWER & SPEED",
    title: "LAMBORGHINI",
    description: "UNLEASH THE BEAST"
  },
  {
    image: "/images/bg3.webp",
    subtitle: "PERFORMANCE REDEFINED",
    title: "PORSCHE",
    description: "PURE DRIVING EXPERIENCE"
  },
  {
    image: "/images/bg4.webp",
    subtitle: "ENGINEERED TO WIN",
    title: "McLAREN",
    description: "AERODYNAMIC EXCELLENCE"
  },
  {
    image: "/images/bg5.jfif",
    subtitle: "LUXURY MEETS POWER",
    title: "BUGATTI",
    description: "BORN FOR GREATNESS"
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [current]);

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${slides[current].image})`,
      }}
    >
      <div className="hero-overlay"></div>

      <button className="arrow left-arrow" onClick={prevSlide}>
        <FaChevronLeft />
      </button>

      <div className="hero-content">
        <p>{slides[current].subtitle}</p>

        <h1>{slides[current].title}</h1>

        <h3>{slides[current].description}</h3>

        <button className="hero-btn">
          <span>EXPLORE COLLECTION</span>
        </button>
      </div>

      <button className="arrow right-arrow" onClick={nextSlide}>
        <FaChevronRight />
      </button>

      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Hero;