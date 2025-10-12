import React from "react";
import "./contactForm.css";

export default function ContactForm() {
  return (
    <form className="form-container" noValidate>
      <div className="input-container">
        <label htmlFor="name">Name</label>
        <input
          className="input-field"
          id="name"
          name="name"
          type="text"
          placeholder="Please enter your name"
        />
      </div>

      <div className="input-container">
        <label htmlFor="email">Email</label>
        <input
          className="input-field"
          id="email"
          name="email"
          type="email"
          placeholder="Please enter your email"
        />
      </div>

      <div className="input-container">
        <label htmlFor="message">Message</label>
        <textarea
          className="input-field"
          id="message"
          name="message"
          type="text"
          placeholder="Please enter your message"
        />
      </div>

      <button type="submit" className="input-btn">
        Send Message
      </button>
    </form>
  );
}
