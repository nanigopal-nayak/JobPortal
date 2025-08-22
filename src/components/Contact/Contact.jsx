import "./Contact.css";
import { FaUser, FaEnvelope, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Contact Us</h2>
        <p className="contact-text">
          Have questions or suggestions? We’d love to hear from you!  
          Fill out the form below and our team will get back to you.
        </p>

        <form className="contact-form">
          <div className="input-group">
            <FaUser className="input-icon" />
            <input type="text" placeholder="Your Name" required />
          </div>

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input type="email" placeholder="Your Email" required />
          </div>

          <div className="input-group textarea-group">
            <textarea placeholder="Your Message" rows="4" required></textarea>
          </div>

          <button type="submit">
            <FaPaperPlane className="btn-icon" /> Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
