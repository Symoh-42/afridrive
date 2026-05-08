import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ContactCTA from "../components/ContactCTA";

const Y = "#F5C518";
const B = "#0a0a0a";

const chauffeurServices = [
  {
    id: "airport",
    icon: "✈️",
    title: "Airport Pickups & Drop-offs",
    subtitle: "On time, every time",
    desc: "Never worry about airport transport again. Our chauffeurs track your flight in real-time, meet you at arrivals with a name board, and handle your luggage. Available 24/7 for JKIA, Wilson Airport, and other airstrips.",
    features: ["Flight tracking included", "Meet & greet at arrivals", "Luggage assistance", "24/7 availability", "JKIA & Wilson Airport", "Corporate accounts available"],
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop",
  },
  {
    id: "local",
    icon: "🏙️",
    title: "Local & Executive Transfers",
    subtitle: "Nairobi's premium ride experience",
    desc: "Whether it's a board meeting in Westlands, a diplomatic engagement in Karen, or a high-profile event in the CBD — our professionally trained chauffeurs ensure you arrive looking the part. Discreet, punctual, and impeccably dressed.",
    features: ["Professional uniformed drivers", "Premium vehicle fleet", "Privacy & discretion guaranteed", "Corporate event transfers", "VIP & diplomatic service", "Hourly or trip-based billing"],
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&auto=format&fit=crop",
  },
];

export default function Chauffeur() {
  return (
    <>
      <PageHero
        tag="Premium Chauffeur"
        title="CHAUFFEUR SERVICES"
        subtitle="Professional. Discreet. Always on time. Your journey elevated."
        bgImage="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1400&auto=format&fit=crop"
      />

      {/* Services */}
      {chauffeurServices.map((s, i) => (
        <section key={s.id} id={s.id} style={{ background: i % 2 === 0 ? "#060606" : "#080808", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", direction: i % 2 !== 0 ? "rtl" : "ltr" }}>
            <div style={{ direction: "ltr" }}>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.25rem" }}>{s.icon} {s.subtitle}</p>
              <div style={{ width: 50, height: 3, background: Y, margin: "0.75rem 0 1.25rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>{s.title}</h2>
              <p style={{ color: "#888", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "2rem" }}>{s.desc}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "2rem" }}>
                {s.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ color: Y, fontSize: "0.8rem" }}>✓</span>
                    <span style={{ color: "#aaa", fontFamily: "'Rajdhani', sans-serif", fontWeight: 500, fontSize: "0.88rem" }}>{f}</span>
                  </div>
                ))}
              </div>
              <a href="tel:0743193529" style={{ background: Y, color: B, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.8rem 2.25rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.85rem", display: "inline-block" }}>
                Book This Service
              </a>
            </div>
            <div style={{ direction: "ltr", position: "relative" }}>
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img src={s.image} alt={s.title} style={{ width: "100%", height: 380, objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(45deg, rgba(10,10,10,0.4) 0%, transparent 60%)" }} />
              </div>
              <div style={{ position: "absolute", bottom: -16, right: -16, width: 120, height: 120, border: `2px solid ${Y}`, opacity: 0.3, zIndex: -1 }} />
            </div>
          </div>
        </section>
      ))}

      {/* Fleet preview */}
      <section style={{ background: Y, padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2.5rem", color: B, letterSpacing: "0.04em", marginBottom: "0.5rem" }}>OUR CHAUFFEUR FLEET</h2>
            <p style={{ color: "#333", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem" }}>
              Mercedes-Benz E-Class • BMW 5 Series • Toyota Land Cruiser V8 • Range Rover Sport
            </p>
          </div>
          <Link to="/contact" style={{ background: B, color: "#f8f8f8", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.8rem 2.5rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.85rem" }}>
            Request a Quote
          </Link>
        </div>
      </section>

      <ContactCTA title="Need a Chauffeur?" subtitle="Available for one-off trips, event hire, or ongoing executive transport contracts." />

      <style>{`
        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
          }
        }
      `}</style>
    </>
  );
}
