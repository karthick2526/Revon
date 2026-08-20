import { useState } from "react";
import "./Collection.css";
import { FaArrowRight } from "react-icons/fa";

const carsData = [
  {
    brand: "Ferrari",
    name: "Ferrari SF90",
    price: "₹5.2 Crore",
    image: "/images/collection/ferrari_sf90.jfif",
    range: "15 mi",
    acceleration: "2.0 s",
    topSpeed: "211 mph",
    power: "986 hp"
  
  },
  {
    brand: "Lamborghini",
    name: "Lamborghini Aventador",
    price: "₹8.5 Crore",
    image: "/images/collection/lambo_aven.jfif",
    range: "310 mi",
    acceleration: "2.8 s",
    topSpeed: "217 mph",
    power: "759 hp"
    
  },
  {
    brand: "McLaren",
    image: "/images/collection/mclaren_765.jfif",
    name: "McLaren 720S",
    price: "₹4.6 Crore",
    range: "300 mi",
    acceleration: "2.7 s",
    topSpeed: "212 mph",
    power: "710 hp",
   
  },


  {
    brand: "Porsche",
    image: "/images/collection/por_pana.jfif",
    name: "Porsche Panamera",
    price: "₹2.0 Crore",
    range: "450 mi",
    acceleration: "3.6 s",
    topSpeed: "196 mph",
    power: "620 hp",
    
  },

  {
    brand: "Audi",
    image: "/images/collection/audi_r8.jfif",
    name: "Audi R8",
    price: "₹2.7 Crore",
    range: "320 mi",
    acceleration: "3.1 s",
    topSpeed: "205 mph",
    power: "602 hp"
    
  },

  {
    brand: "Nissan",
    image: "/images/collection/nissan_sky.jfif",
    name: "Nissan Skyline R34",
    price: "₹1.5 Crore",
    range: "280 mi",
    acceleration: "4.9 s",
    topSpeed: "165 mph",
    power: "276 hp"
    
  },

  {
    brand: "Benz",
    image: "/images/collection/benz_s.jfif",
    name: "Mercedes S-Class",
    price: "₹2.2 Crore",
    range: "520 mi",
    acceleration: "4.4 s",
    topSpeed: "155 mph",
    power: "496 hp"
    
  },

  {
    brand: "Buggati",
    image: "/images/collection/bugatti_divo.jfif",
    name: "Bugatti Tourbillon",
    price: "₹35 Crore",
    range: "430 mi",
    acceleration: "2.0 s",
    topSpeed: "277 mph",
    power: "1800 hp"
    
  },

  {
    brand: "Bmw",
    image: "/images/collection/bmw_m5.jfif",
    name: "BMW M5 CS",
    price: "₹2.2 Crore",
    range: "420 mi",
    acceleration: "2.9 s",
    topSpeed: "190 mph",
    power: "627 hp"
   
  },

  {
    brand: "Aston",
    image: "/images/collection/Aston_db12.jfif", 
    name: "Aston Martin DBS",
    price: "₹5.0 Crore",
    range: "390 mi",
    acceleration: "3.2 s",
    topSpeed: "211 mph",
    power: "715 hp"
   
  },

  {
    brand: "Ferrari",
    image: "/images/collection/ferrari_812.jfif",
    name: "Ferrari 812 Superfast",
    price: "₹5.8 Crore",
    range: "340 mi",
    acceleration: "2.8 s",
    topSpeed: "211 mph",
    power: "789 hp"
  
  },
  {
    brand: "Lamborghini",
    image: "/images/collection/lambo_hur.jfif",
    name: "Lamborghini Huracan",
    price: "₹4.9 Crore",
    range: "280 mi",
    acceleration: "3.0 s",
    topSpeed: "193 mph",
    power: "631 hp"
   
  },
  {
    brand: "McLaren",
    image: "/images/collection/mclaren_p1.jfif",
    name: "McLaren P1",
    price: "₹12 Crore",
    range: "330 mi",
    acceleration: "2.7 s",
    topSpeed: "217 mph",
    power: "903 hp"
    
  },


  {
    brand: "Porsche",
    image: "/images/collection/por_911_t.jfif",
    name: "Porsche 911 GT3 RS",
    price: "₹3.5 Crore",
    range: "310 mi",
    acceleration: "3.0 s",
    topSpeed: "184 mph",
    power: "518 hp"
   
  },

  {
    brand: "Audi",
    image: "/images/collection/audi_rs7.jfif",
    name: "Audi RS7",
    price: "₹2.3 Crore",
    range: "450 mi",
    acceleration: "3.5 s",
    topSpeed: "190 mph",
    power: "621 hp"
  
  },

  {
    brand: "Nissan",
    image: "/images/collection/nissan_gt_r34.jfif",
    name: "Nissan GT-R Nismo",
    price: "₹2.6 Crore",
    range: "315 mi",
    acceleration: "2.9 s",
    topSpeed: "205 mph",
    power: "600 hp"
    
  },

  {
    brand: "Benz",
    image: "/images/collection/benz_amg_gt.jfif",
    name: "Mercedes-AMG GT",
    price: "₹3.5 Crore",
    range: "340 mi",
    acceleration: "3.1 s",
    topSpeed: "202 mph",
    power: "720 hp"
    
  },

  {
    brand: "Buggati",
    image: "/images/collection/bugatti_chi.jfif",
    name: "Bugatti Chiron",
    price: "₹32 Crore",
    range: "380 mi",
    acceleration: "2.3 s",
    topSpeed: "273 mph",
    power: "1578 hp"
   
  },

  {
    brand: "Bmw",
    image: "/images/collection/bmw_m8.jfif",
    name: "BMW M8 Competition",
    price: "₹2.4 Crore",
    range: "400 mi",
    acceleration: "3.0 s",
    topSpeed: "190 mph",
    power: "617 hp"
    
  },

  {
    brand: "Aston",
    image: "/images/collection/Aston_valk.jfif",
    name: "Aston Martin Valkyrie",
    price: "₹25 Crore",
    range: "350 mi",
    acceleration: "2.5 s",
    topSpeed: "250 mph",
    power: "1160 hp"
   
  },

  {
    brand: "Ferrari",
    image: "/images/collection/ferrari_f8.jfif",
    name: "Ferrari 296 GTB",
    price: "₹5.4 Crore",
    range: "16 mi (EV)",
    acceleration: "2.9 s",
    topSpeed: "205 mph",
    power: "819 hp"
    
  },
  {
    brand: "Lamborghini",
    image: "/images/collection/lambo_rev.jfif",
    name: "Lamborghini Revuelto",
    price: "₹8.9 Crore",
    range: "10 mi (EV)",
    acceleration: "2.5 s",
    topSpeed: "217 mph",
    power: "1001 hp"
   
  },
  {
    brand: "McLaren",
    image: "/images/collection/mclaren_senna.jfif",
    name: "McLaren Senna",
    price: "₹12 Crore",
    range: "280 mi",
    acceleration: "2.7 s",
    topSpeed: "208 mph",
    power: "789 hp"
   
  },


  {
    brand: "Porsche",
    image: "/images/collection/por_car_gt.jfif",
    name: "Porsche Carrera GT",
    price: "₹15 Crore",
    range: "300 mi",
    acceleration: "3.5 s",
    topSpeed: "205 mph",
    power: "603 hp"
   
  },

  {
    brand: "Audi",
    image: "/images/collection/audi_tt.jfif",
    name: "Audi TT RS",
    price: "₹85 Lakh",
    range: "320 mi",
    acceleration: "3.6 s",
    topSpeed: "174 mph",
    power: "394 hp"
    
  },

  {
    brand: "Benz",
    image: "/images/collection/benz_amg_one.jfif",
    name: "Mercedes-AMG ONE",
    price: "₹27 Crore",
    range: "11 mi",
    acceleration: "2.9 s",
    topSpeed: "219 mph",
    power: "1063 hp"
    
   
  },

  {
    brand: "Buggati",
    image: "/images/collection/bugatti_boli.jfif",
    name: "Bugatti Bolide",
    price: "₹35 Crore",
    range: "300 mi",
    acceleration: "2.2 s",
    topSpeed: "236 mph",
    power: "1578 hp"
    
  },

  {
    brand: "Bmw",
    image: "/images/collection/bmw_x8.jfif",
    name: "BMW XM Label Red",
    price: "₹3.2 Crore",
    range: "48 mi",
    acceleration: "3.7 s",
    topSpeed: "180 mph",
    power: "738 hp"
   
  },

  {
    brand: "Aston",
    image: "/images/collection/Aston_valh.jfif",
    name: "Aston Martin Valhalla",
    price: "₹12 Crore",
    range: "9 mi",
    acceleration: "2.5 s",
    topSpeed: "217 mph",
    power: "998 hp"
    
   
  },

  {
    brand: "Lamborghini",
    image: "/images/collection/lambo_tem.jfif",
    name: "Lamborghini Temerario",
    price: "₹6 Crore",
    range: "10 mi",
    acceleration: "2.7 s",
    topSpeed: "210 mph",
    power: "907 hp"
 
  },

  {
    brand: "Porsche",
    image: "/images/collection/por_918.jfif",
    name: "Porsche 918 Spyder",
    price: "₹15 Crore",
    range: "12 mi",
    acceleration: "2.5 s",
    topSpeed: "214 mph",
    power: "887 hp"
  
  },

  {
    brand: "Benz",
    image: "/images/collection/benz_g63.jfif",
    name: "Mercedes G63 AMG",
    price: "₹4 Crore",
    range: "420 mi",
    acceleration: "4.3 s",
    topSpeed: "149 mph",
    power: "577 hp"
   
    
  },



];



function FeaturedCars() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);



  const filteredCars =
    filter === "All"
      ? carsData
      : carsData.filter((car) => car.brand === filter);

  const displayedCars = filter === "All" && !showAll
    ? filteredCars.slice(0, 16)
    : filteredCars;

  return (
    <section className="featured">
      <p className="section-subtitle">OUR COLLECTION</p>
      <h2 className="section-title">FEATURED SUPERCARS</h2>

      <div className="filter-buttons">
        <button
          className={filter === "All" ? "active" : ""}
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={filter === "Ferrari" ? "active" : ""}
          onClick={() => setFilter("Ferrari")}
        >
          Ferrari
        </button>

        <button
          className={filter === "Lamborghini" ? "active" : ""}
          onClick={() => setFilter("Lamborghini")}
        >
          Lamborghini
        </button>

        <button
          className={filter === "McLaren" ? "active" : ""}
          onClick={() => setFilter("McLaren")}
        >
          McLaren
        </button>

        <button
          className={filter === "Porsche" ? "active" : ""}
          onClick={() => setFilter("Porsche")}
        >
          Porsche
        </button>

        <button
          className={filter === "Audi" ? "active" : ""}
          onClick={() => setFilter("Audi")}
        >
          Audi
        </button>
        <button
          className={filter === "Nissan" ? "active" : ""}
          onClick={() => setFilter("Nissan")}
        >
          Nissan
        </button>
        <button
          className={filter === "Benz" ? "active" : ""}
          onClick={() => setFilter("Benz")}
        >
          Benz
        </button>
        <button
          className={filter === "Buggati" ? "active" : ""}
          onClick={() => setFilter("Buggati")}
        >
          Buggati
        </button>

        <button
          className={filter === "Bmw" ? "active" : ""}
          onClick={() => setFilter("Bmw")}
        >
          Bmw
        </button>

        <button
          className={filter === "Aston" ? "active" : ""}
          onClick={() => setFilter("Aston")}
        >
          Aston Martin
        </button>

      </div>

      <div className="cars-grid">
        {displayedCars.map((car, index) => (

          <div className="car-card" key={index}>


            <img src={car.image} alt={car.name} />





            <div className="car-overlay">


              <h3>
                {car.name}
              </h3>


              <p>
                {car.price}
              </p>



          <div className="car-spec">
            <div>
              <span>RANGE</span>
              <b>{car.range}</b>
            </div>

            <div>
              <span>0-60 MPH</span>
              <b>{car.acceleration}</b>
            </div>

            <div>
              <span>TOP SPEED</span>
              <b>{car.topSpeed}</b>
            </div>

            <div>
              <span>POWER</span>
              <b>{car.power}</b>
            </div>
          </div>
       </div>
 </div>

        ))}

      </div>



      {filter === "All" && carsData.length > 16 && (
        <div className="view-all-container">
          <button className="view-all-btn" onClick={() => setShowAll(!showAll)}> {showAll ? "VIEW LESS" : "VIEW ALL CARS"}  </button>
        </div>
      )}



    </section>
  );
}

export default FeaturedCars;