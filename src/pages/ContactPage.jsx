import React, { useState } from "react";
import ContactForm from "../components/ContactForm/ContactForm";
import usePageMeta from "../hooks/usePageMeta";

// Dev env form handling with fromspree.io
const FORM_ACTION = process.env.FORMSPREE_ACTION;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  usePageMeta(
    "Contact — Indigo Coffee Co.",
    "Questions about blends, sourcing, or gift cards? Get in touch with our team."
  );

  // On change event handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validate = (values) => {
    const next = {};
    if (!values.name.trim()) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!values.message.trim()) {
      next.message = "Please enter a message.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});

    const nextErrors = validate(formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("message", formData.message);

      const res = await fetch(FORM_ACTION, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
      console.log(`An error has occurred: ${error}`);
    }
  };

  return (
    <section className="section">
      <div className="page-container">
        <h1>Contact Us.</h1>
        <p className="muted">
          Questions about blends, sourcing, or gift cards? We would love to hear
          from you.
        </p>

        <ContactForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          status={status}
          errors={errors}
        />
      </div>
    </section>
  );
}
