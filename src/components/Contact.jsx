import React, { useState } from "react";
import Toast from "./Toast";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState({ show: false, type: "success", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      showToast("error", "Fill all fields!");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        showToast("error", data?.message || "Failed to send message");
        setLoading(false);
        return;
      }

      showToast("success", "Message sent!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      showToast("error", "Server not reachable (backend down / CORS issue)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-wrapper section-box">
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit} className="contact-form">
        {["name", "email", "message"].map((f) => (
          <div key={f} className="input-group">
            {f === "message" ? (
              <textarea
                name={f}
                value={formData[f]}
                onChange={handleChange}
                rows={5}
                required
              />
            ) : (
              <input
                type={f === "email" ? "email" : "text"}
                name={f}
                value={formData[f]}
                onChange={handleChange}
                required
              />
            )}
            <label>{f === "message" ? "Message" : f.charAt(0).toUpperCase() + f.slice(1)}</label>
          </div>
        ))}

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message 🚀"}
        </button>
      </form>

      <Toast
        message={toast.message}
        type={toast.type}
        show={toast.show}
        onClose={() => setToast((t) => ({ ...t, show: false }))}
      />
    </section>
  );
}