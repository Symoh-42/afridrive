import { vehicles, formatPrice } from "../data/vehicles";
import VehicleCard from "../components/VehicleCard";
import PageHero from "../components/PageHero";
import ContactCTA from "../components/ContactCTA";

const Y = "#F5C518";
const hirevehicles = vehicles.filter(v => v.status === "hire");

const packages = [
  { title: "Daily Hire", duration: "1–6 days", desc: "Perfect for short trips, events, or when your car is in the shop.", icon: "☀️" },
  { title: "Weekly Package", duration: "7–29 days", desc: "Business trips, upcountry travel, or extended use. Save more per day.", icon: "📅" },
  { title: "Monthly Leasing", duration: "30+ days", desc: "Corporate and long-term arrangements with flexible terms and dedicated support.", icon: "🏢" },
];

export default function CarHire() {
  return (
    <>
      <PageHero tag="Flexible Mobility" title="CAR HIRE & LEASING" subtitle="Premium vehicles for every occasion. Self-drive or with a chauffeur — your choice." bgImage="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1400&auto=format&fit=crop" />

      {/* Packages */}
      <section style={{ background: "#060606", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Hire Options</p>
            <div style={{ width: 50, height: 3, background: Y, marginBottom: "1rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em" }}>Packages for Every Need</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {packages.map((p, i) => (
              <div key={i} className="card" style={{ padding: "2rem" }}>
                <span style={{ fontSize: "2rem", display: "block", marginBottom: "1rem" }}>{p.icon}</span>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>{p.title}</h3>
                <p style={{ color: Y, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.12em", marginBottom: "0.75rem" }}>{p.duration}</p>
                <p style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available for hire */}
      <section style={{ background: "#080808", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Available Now</p>
            <div style={{ width: 50, height: 3, background: Y, marginBottom: "1rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em" }}>Hire Fleet</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {hirevehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        </div>
      </section>

      {/* Info strip */}
      <section style={{ background: "#111", borderTop: "1px solid #1e1e1e", borderBottom: "1px solid #1e1e1e", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
          {[
            { icon: "🪪", title: "Requirements", items: ["Valid driving licence", "National ID or Passport", "Security deposit required"] },
            { icon: "⛽", title: "Fuel Policy", items: ["Full-to-full policy", "Return vehicle with same fuel level", "Fuel charges apply if not returned full"] },
            { icon: "📍", title: "Delivery", items: ["Free delivery within Nairobi", "Airport delivery available", "Upcountry delivery by arrangement"] },
          ].map((sec, i) => (
            <div key={i}>
              <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "0.75rem" }}>{sec.icon}</span>
              <h4 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", color: Y, letterSpacing: "0.08em", marginBottom: "0.75rem" }}>{sec.title}</h4>
              {sec.items.map((item, j) => (
                <p key={j} style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", marginBottom: "0.4rem" }}>• {item}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <ContactCTA title="Book Your Vehicle Today" subtitle="Contact us to check availability and secure your booking." />
    </>
  );
}
