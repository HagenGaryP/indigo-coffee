import React from "react";
import ContactForm from "../components/ContactForm/ContactForm";

export default function ContactPage() {
  return (
    <section className="section">
      <div className="page-container">
        <h1>Contact Us.</h1>
        <p className="muted">
          Questions about blends, sourcing, or gift cards? We would love to hear
          from you.
        </p>

        <ContactForm />
      </div>
    </section>
  );
}
