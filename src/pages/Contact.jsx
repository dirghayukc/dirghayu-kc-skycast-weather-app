import { useState } from "react";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  }

  return (
    <div className="page-container narrow-page">
      <section className="page-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact <span>SkyCast.</span></h1>
        <p>Use the form below to share feedback or ask a question about this project.</p>
      </section>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="6"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            required
          />
        </div>

        <button className="primary-button" type="submit">Send message</button>
        {submitted && (
          <p className="success-message" role="status">
            Thank you. Your form has been validated successfully. This demo does not send messages to a server.
          </p>
        )}
      </form>
    </div>
  );
}