import "./Services.css";

import {
  FaCar,
  FaDollarSign,
  FaGlobe,
  FaTools,
  FaCog,
  FaHeadset,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCar />,
    title: "LUXURY CAR SALES",
    desc: "Exclusive new and pre-owned supercars handpicked for you.",
  },
  {
    icon: <FaDollarSign />,
    title: "CAR FINANCING",
    desc: "Flexible financing solutions tailored for premium vehicles.",
  },
  {
    icon: <FaGlobe />,
    title: "GLOBAL IMPORT & EXPORT",
    desc: "Worldwide sourcing and secure shipping to your location.",
  },
  {
    icon: <FaTools />,
    title: "MAINTENANCE SUPPORT",
    desc: "Certified service, inspection and ongoing maintenance support.",
  },
  {
    icon: <FaCog />,
    title: "CUSTOM MODIFICATIONS",
    desc: "Personalized upgrades for performance and aesthetics.",
  },
  {
    icon: <FaHeadset />,
    title: "CONCIERGE SERVICE",
    desc: "VIP support from inquiry to delivery and beyond.",
  },
];

function Services() {
  return (
    <section className="services">
      <p className="sub-title">OUR SERVICES</p>

      <h2 className="title">PREMIUM SERVICES</h2>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;