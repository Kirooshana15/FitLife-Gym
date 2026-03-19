import React, { useState } from "react";
import Text from "../atoms/Text";

const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__bg">
        {/* ── Page Title ─────────────────────── */}
        <div className="contact__header">
          <Text variant="h2" className="contact__title">
            <div className="lines">
              <span className="line line-1"></span>
              <span className="line line-2"></span>
            </div>
            <span className="title-text">CONTACT US</span>
          </Text>
        </div>

        {/* ── Form Container ─────────────────── */}
        <div className="contact__form-container">
          {isSubmitted ? (
            <div className="contact__success">
              <h3 className="success-title">Message Sent!</h3>
              <p className="success-msg">
                Thank you for reaching out. Our team will contact you shortly.
              </p>
              <button 
                className="btn btn--primary success-btn" 
                onClick={() => setIsSubmitted(false)}
              >
                Go Back
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} required></textarea>
              </div>
              <button type="submit" className="btn btn--primary contact__submit">
                Send
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
