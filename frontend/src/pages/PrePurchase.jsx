import PageHero from "../components/PageHero";
import ContactCTA from "../components/ContactCTA";

const Y = "#F5C518";

const checks = [
  { icon: "🔧", title: "Mechanical Inspection", items: ["Engine condition and performance", "Gearbox and drivetrain", "Brakes and suspension", "Exhaust system check"] },
  { icon: "🚘", title: "Body & Exterior", items: ["Panel gaps and alignment", "Rust and corrosion check", "Accident/repair history", "Paint condition analysis"] },
  { icon: "💡", title: "Electrical Systems", items: ["Battery and alternator test", "All lights and signals", "AC and heating systems", "ECU diagnostics scan"] },
  { icon: "🪑", title: "Interior Check", items: ["Upholstery condition", "All controls and features", "Dashboard warning lights", "Windows and sunroof"] },
  { icon: "📋", title: "Documentation Review", items: ["Logbook verification", "NTSA records check", "Outstanding duties check", "Insurance history"] },
  { icon: "📊", title: "Market Valuation", items: ["Current market value", "Fair price assessment", "Negotiation guidance", "Written report provided"] },
];

export default function PrePurchase() {
  return (
    <>
      <PageHero
        tag="Vehicle Inspection"
        title="PRE-PURCHASE INSPECTION"
        subtitle="Don't buy blind. Our experts inspect any vehicle so you buy with confidence."
        bgImage="https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=1400&auto=format&fit=crop"
      />

      {/* Value prop */}
      <section style={{ background: Y, padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: "3rem", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { stat: "KSh 2,500", label: "Standard Inspection Fee" },
            { stat: "100+", label: "Check Points" },
            { stat: "24hr", label: "Report Turnaround" },
            { stat: "100%", label: "Unbiased Report" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2.5rem", color: "#0a0a0a", letterSpacing: "0.05em" }}>{s.stat}</p>
              <p style={{ color: "#333", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we check */}
      <section style={{ background: "#080808", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Comprehensive Check</p>
            <div style={{ width: 50, height: 3, background: Y, marginBottom: "1rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em" }}>What We Inspect</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {checks.map((c, i) => (
              <div key={i} className="card" style={{ padding: "1.75rem" }}>
                <span style={{ fontSize: "1.75rem", display: "block", marginBottom: "0.75rem" }}>{c.icon}</span>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "1rem" }}>{c.title}</h3>
                {c.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.5rem" }}>
                    <span style={{ color: Y, fontSize: "0.7rem" }}>▸</span>
                    <span style={{ color: "#888", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem" }}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to book */}
      <section style={{ background: "#060606", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Simple Process</p>
          <div style={{ width: 50, height: 3, background: Y, margin: "0.75rem auto 1.25rem" }} />
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em", marginBottom: "3rem" }}>How to Book an Inspection</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem" }}>
            {[
              { num: "1", title: "Contact Us", desc: "Call or WhatsApp us with the vehicle details and location." },
              { num: "2", title: "Schedule", desc: "We arrange a convenient time with the seller and our inspector." },
              { num: "3", title: "Inspection", desc: "Our certified mechanic conducts a thorough 100+ point check." },
              { num: "4", title: "Get Report", desc: "Receive a detailed written report within 24 hours of inspection." },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ width: 56, height: 56, background: Y, clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", color: "#0a0a0a" }}>{s.num}</span>
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA title="Book an Inspection Now" subtitle="A small fee today can save you hundreds of thousands in costly surprises." />
    </>
  );
}
