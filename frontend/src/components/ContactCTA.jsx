import { Link } from "react-router-dom";
const Y = "#F5C518";
const B = "#0a0a0a";

export default function ContactCTA({ title = "Ready to Get Started?", subtitle = "Our team is on hand to help you find exactly what you need." }) {
  return (
    <section style={{ background: Y, padding: "5rem 1.5rem", textAlign: "center" }}>
      <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.72rem", color: B, opacity: 0.6, marginBottom: "0.5rem" }}>Get In Touch</p>
      <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: B, letterSpacing: "0.04em", marginBottom: "1rem" }}>{title}</h2>
      <p style={{ color: "#333", fontFamily: "'Inter', sans-serif", fontSize: "1rem", marginBottom: "2rem", maxWidth: 480, margin: "0 auto 2rem" }}>{subtitle}</p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <Link to="/contact" style={{ background: B, color: "#f8f8f8", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.8rem 2.5rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.88rem", transition: "opacity 0.2s" }}>Contact Us</Link>
        <a href="tel:0743193529" style={{ background: "transparent", color: B, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.75rem 2.5rem", border: "2px solid " + B, clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.88rem" }}>Call Now</a>
      </div>
    </section>
  );
}
