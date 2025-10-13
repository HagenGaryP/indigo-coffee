import React from "react";
import "./contactForm.css";

export default function ContactForm({
  formData,
  handleChange,
  handleSubmit,
  status,
  errors,
}) {
  return (
    <form className="form-container" noValidate onSubmit={handleSubmit}>
      <div className="input-container">
        <label htmlFor="name">Name</label>
        <input
          className="input-field"
          id="name"
          name="name"
          type="text"
          placeholder="Please enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        {errors?.name && <p className="form-error">{errors.name}</p>}
      </div>

      <div className="input-container">
        <label htmlFor="email">Email</label>
        <input
          className="input-field"
          id="email"
          name="email"
          type="email"
          placeholder="Please enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors?.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="input-container">
        <label htmlFor="message">Message</label>
        <textarea
          className="input-field"
          id="message"
          name="message"
          placeholder="Please enter your message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        {errors?.message && <p className="form-error">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="input-btn"
        disabled={status === "submitting"}
      >
        Send Message
      </button>

      {status === "success" && (
        <p className="success" role="status">
          Your message was sent. Thank you!
        </p>
      )}
      {status === "error" && (
        <p className="error" role="status">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
