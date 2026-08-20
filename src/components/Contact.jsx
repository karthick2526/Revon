import { useState } from "react";
import "./Contact.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    car: "",
    budget: "",
    contactMethod: "",
    testDrive: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Full Name is required";

    if (!formData.email.trim())
      newErrors.email = "Email is required";

    if (
      formData.email &&
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid Email";
    }

    if (!formData.phone.trim())
      newErrors.phone = "Phone Number is required";

    if (formData.phone && !/^\d{10}$/.test(formData.phone))
      newErrors.phone = "Enter 10 digit number";

    if (!formData.car)
      newErrors.car = "Please select a car";

    if (!formData.budget)
      newErrors.budget = "Please select budget";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section className="contact">
      <div className="contact-container">

        <div className="contact-left">
          <span className="tag">CONTACT US</span>

          <h1>GET IN TOUCH</h1>

          <p>
            Looking for your dream luxury car?
            Our specialists are ready to help you
            find the perfect vehicle.
          </p>

          <div className="info">
            <p>
              <FaMapMarkerAlt className="icon" />
              Karur, Tamil Nadu
            </p>

            <p>
              <FaPhoneAlt className="icon" />
              +91 93613 88275
            </p>

            <p>
              <FaEnvelope className="icon" />
              info@revoncars.com
            </p>
          </div>
        </div>

        <div className="contact-right">

          {submitted ? (
            <div className="success-box">
              <div className="success-icon">✓</div>

              <h2>Consultation Booked!</h2>

              <p>
                Thank you for choosing Revon Luxury Cars.
                Our luxury advisor will contact you soon.
              </p>

              <div className="summary">
                <p><strong>Car :</strong> {formData.car}</p>
                <p><strong>Budget :</strong> {formData.budget}</p>
                <p><strong>Test Drive :</strong> {formData.testDrive}</p>
              </div>

              <button
                className="again-btn"
                onClick={() => setSubmitted(false)}
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error">{errors.name}</span>}

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
              />

              <select
                name="car"
                value={formData.car}
                onChange={handleChange}
              >
                <option value="">Select Dream Car</option>
                <option>Ferrari SF90</option>
                <option>Lamborghini Huracan</option>
                <option>Rolls Royce Ghost</option>
                <option>Porsche 911 Turbo</option>
                <option>McLaren 720S</option>
                <option>Bugatti Chiron</option>
              </select>
              {errors.car && <span className="error">{errors.car}</span>}

              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
              >
                <option value="">Budget Range</option>
                <option>₹50L - ₹1Cr</option>
                <option>₹1Cr - ₹3Cr</option>
                <option>₹3Cr - ₹5Cr</option>
                <option>₹5Cr+</option>
              </select>
              {errors.budget && <span className="error">{errors.budget}</span>}

              <select
                name="contactMethod"
                value={formData.contactMethod}
                onChange={handleChange}
              >
                <option value="">Preferred Contact</option>
                <option>Phone Call</option>
                <option>WhatsApp</option>
                <option>Email</option>
              </select>

              <select
                name="testDrive"
                value={formData.testDrive}
                onChange={handleChange}
              >
                <option value="">Need Test Drive?</option>
                <option>Yes</option>
                <option>No</option>
              </select>

              <textarea
                rows="5"
                name="message"
                placeholder="Tell us your requirements..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>

              <button type="submit" className="submit-btn">
                BOOK CONSULTATION
              </button>

            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;