import "./Footer.css";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top-line"></div>

      <div className="footer-container">

        <div className="footer-logo">
         
        <img src={"/images/logo_2.png"} alt="Raven Logo" />
      </div>

        <ul className="footer-menu">
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/our-story">OUR STORY</Link></li>
          <li><Link to="/services">SERVICES</Link></li>
          <li><Link to="/collection">COLLECTION</Link></li>
          <li><Link to="/gallery">GALLERY</Link></li>
          <li><Link to="/testimonials">TESTIMONIALS</Link></li>
          <li><Link to="/contact">CONTACT US</Link></li>
        </ul>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Revon Premium Cars. All Rights Reserved.
        </p>

        <div className="follow-section">

          <span>FOLLOW US</span>

          <div className="social-icons">
            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaYoutube />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;