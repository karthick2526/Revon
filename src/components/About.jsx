import { useState, useEffect } from "react";
import { FaCar, FaAward, FaGlobe, FaGem } from "react-icons/fa";
import "./About.css";

const About = () => {
  const [showMore, setShowMore] = useState(false);

  const [cars, setCars] = useState(0);
  const [years, setYears] = useState(0);
  const [partners, setPartners] = useState(0);
  const [premium, setPremium] = useState(0);

  useEffect(() => {
    const animateValue = (setter, end, speed) => {
      let start = 0;

      const timer = setInterval(() => {
        start += 1;

        setter(start);

        if (start >= end) {
          clearInterval(timer);
        }
      }, speed);
    };

    animateValue(setCars, 500, 5);
    animateValue(setYears, 15, 80);
    animateValue(setPartners, 50, 40);
    animateValue(setPremium, 100, 20);
  }, []);

  return (
    <section className="about">

      <div className="about-left">
        <p className="story">OUR STORY</p>

        <h1>
          ABOUT <span>REVON</span>
        </h1>

        <p className="main-text">
          Revon is more than a showroom. It's a destination for
          automotive excellence.
        </p>

        <p className="main-text">
          We curate the world's finest supercars for collectors
          and enthusiasts who demand the best.
        </p>

        <p className="main-text">
          From rare Ferrari to limited edition hypercars, our
          collection is a testament to luxury, performance and
          prestige.
        </p>

        {showMore && (
          <div className="extra-content">
            <p>
              Since our founding, Raven has delivered some of the
              world's most exclusive supercars and luxury vehicles.
            </p>

            <p>
              Our collection includes Ferrari, Lamborghini,
              McLaren, Porsche, Bugatti and many more iconic brands.
            </p>

            <p>
              Every vehicle is carefully inspected and maintained
              to ensure unmatched quality and performance.
            </p>
          </div>
        )}

        <button
          className="learn-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "SHOW LESS ▲" : "LEARN MORE ▶"}
        </button>
      </div>

      <div className="about-right">
        <div className="stat">
          <FaCar className="icon" />
          <h2>{cars}+</h2>
          <p>CARS SOLD</p>
        </div>

        <div className="stat">
          <FaAward className="icon" />
          <h2>{years}+</h2>
          <p>YEARS EXPERIENCE</p>
        </div>

        <div className="stat">
          <FaGlobe className="icon" />
          <h2>{partners}+</h2>
          <p>GLOBAL PARTNERS</p>
        </div>

        <div className="stat">
          <FaGem className="icon" />
          <h2>{premium}%</h2>
          <p>PREMIUM COLLECTION</p>
        </div>
      </div>

    </section>
  );
};

export default About;