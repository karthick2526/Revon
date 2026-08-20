import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";


const Navbar = () => {


  const [menuOpen, setMenuOpen] = useState(false);



  const closeMenu = () => {

    setMenuOpen(false);

  };



  return (
    <nav className="navbar">


      <div className="logo">

        <img 
        src="/images/logo_1.png"
        alt="Revon Logo" />

      </div>




      

      <div 
      className={menuOpen ? "hamburger active" : "hamburger"}

      onClick={()=>setMenuOpen(!menuOpen)}

      >

        <span></span>
        <span></span>
        <span></span>

      </div>




      <ul 
      className={menuOpen ? "nav-links active" : "nav-links"}
      >


        <li>
          <Link to="/" onClick={closeMenu}>
          HOME
          </Link>
        </li>


        <li>
          <Link to="/our-story" onClick={closeMenu}>
          OUR STORY
          </Link>
        </li>


        <li>
          <Link to="/services" onClick={closeMenu}>
          SERVICES
          </Link>
        </li>


        <li>
          <Link to="/collection" onClick={closeMenu}>
          COLLECTION
          </Link>
        </li>


        <li>
          <Link to="/gallery" onClick={closeMenu}>
          GALLERY
          </Link>
        </li>


        <li>
          <Link to="/testimonials" onClick={closeMenu}>
          TESTIMONIALS
          </Link>
        </li>


        <li>
          <Link to="/contact" onClick={closeMenu}>
          CONTACT
          </Link>
        </li>


      </ul>



    </nav>
  );
};


export default Navbar;