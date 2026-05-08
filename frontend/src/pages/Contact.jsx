import { useState } from "react";
import PageHero from "../components/PageHero";

const Y = "#F5C518";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle = {
    width: "100%",
    background: "#111",
    border: "1px solid #2a2a2a",
    color: "#f8f8f8",
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: "0.95rem",
    padding: "0.85rem 1rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <>
      <PageHero tag="We're Here for You" title="CONTACT US" subtitle="Reach out for enquiries, bookings, or just to say hello. We respond fast." bgImage="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&auto=format&fit=crop" />

      <section style={{ background: "#060606", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "5rem", alignItems: "start" }}>
          {/* Info */}
          <div>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Get In Touch</p>
            <div style={{ width: 50, height: 3, background: Y, marginBottom: "1.5rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2.5rem", color: "#f8f8f8", letterSpacing: "0.04em", marginBottom: "1.5rem" }}>WE'D LOVE TO<br />HEAR FROM YOU</h2>
            <p style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "3rem" }}>
              Whether you're looking to buy, hire, import, or need a chauffeur — our team is ready to help. Drop us a message or give us a call.
            </p>

            {[
              { icon: "📍", label: "Location", value: "Kasarani, Nairobi, Kenya" },
              { icon: "📞", label: "Phone / WhatsApp", value: "0743 193 529" },
              { icon: "📧", label: "Email", value: "afridrivecarhiretours@gmail.com" },
              { icon: "🕐", label: "Business Hours", value: "Monday – Saturday: 8:00 AM – 6:00 PM" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 16, marginBottom: "1.75rem", alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, background: "#111", border: `1px solid ${Y}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.2rem" }}>{c.icon}</div>
                <div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: Y, marginBottom: "0.2rem" }}>{c.label}</p>
                  <p style={{ color: "#bbb", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>{c.value}</p>
                </div>
              </div>
            ))}

            <div style={{ display: "flex", gap: 12, marginTop: "2rem" }}>
              <a href="tel:0743193529" style={{ background: Y, color: "#0a0a0a", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.75rem 2rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.82rem" }}>
                📞 Call Now
              </a>
              <a href="https://wa.me/254743193529" target="_blank" rel="noopener noreferrer" style={{ background: "#1a3a1a", border: "1px solid #2a5a2a", color: "#5fdd5f", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.75rem 2rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.82rem" }}>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "#0f0f0f", border: "1px solid #1e1e1e", padding: "2.5rem" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "3rem 0" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", color: Y, letterSpacing: "0.05em", marginBottom: "0.75rem" }}>Message Received!</h3>
                <p style={{ color: "#888", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem" }}>We'll get back to you within 24 hours. Thank you for reaching out.</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.6rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "2rem" }}>Send Us a Message</h3>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", marginBottom: "0.4rem" }}>Full Name *</label>
                      <input name="name" required value={form.name} onChange={handleChange} placeholder="John Doe" style={inputStyle} onFocus={e => e.target.style.borderColor = Y} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", marginBottom: "0.4rem" }}>Phone *</label>
                      <input name="phone" required value={form.phone} onChange={handleChange} placeholder="0700 000 000" style={inputStyle} onFocus={e => e.target.style.borderColor = Y} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", marginBottom: "0.4rem" }}>Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@email.com" style={inputStyle} onFocus={e => e.target.style.borderColor = Y} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", marginBottom: "0.4rem" }}>Service Interested In</label>
                    <select name="service" value={form.service} onChange={handleChange} style={{ ...inputStyle, cursor: "pointer" }} onFocus={e => e.target.style.borderColor = Y} onBlur={e => e.target.style.borderColor = "#2a2a2a"}>
                      <option value="">Select a service...</option>
                      <option>Buy / Sell Vehicle</option>
                      <option>Car Hire & Leasing</option>
                      <option>Chauffeur Service</option>
                      <option>Import on Behalf</option>
                      <option>Pre-Purchase Inspection</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", marginBottom: "0.4rem" }}>Message *</label>
                    <textarea name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell us what you need..." style={{ ...inputStyle, resize: "vertical" }} onFocus={e => e.target.style.borderColor = Y} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
                  </div>
                  <button type="submit" style={{ background: Y, color: "#0a0a0a", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "1rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", border: "none", cursor: "pointer", fontSize: "0.9rem", transition: "background 0.2s" }}>
                    Send Message →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:900px){section>div[style*="1fr 1.4fr"]{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
