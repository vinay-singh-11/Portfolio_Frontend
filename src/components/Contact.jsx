import React, { useState } from "react";
import Toast from "./Toast";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState({ show: false, type: "success", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setToast({ show: true, type: "error", message: "Fill all fields!" });
      setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToast({ show: true, type: "success", message: "Message sent!" });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setToast({ ...toast, show: false }), 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="section-wrapper section-box">
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        {["name","email","message"].map((f)=>(
          <div key={f} className="input-group">
            {f==="message" ? (
              <textarea name={f} value={formData[f]} onChange={handleChange} rows={5} required />
            ) : (
              <input type={f==="email"?"email":"text"} name={f} value={formData[f]} onChange={handleChange} required />
            )}
            <label>{f==="message"?"Message":f.charAt(0).toUpperCase()+f.slice(1)}</label>
          </div>
        ))}
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message 🚀"}
        </button>
      </form>
      <Toast message={toast.message} type={toast.type} show={toast.show} onClose={()=>setToast({ ...toast, show:false })}/>
    </section>
  );
}