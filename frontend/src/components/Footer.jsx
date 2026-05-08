import { Link } from "react-router-dom";

export default function Footer() {
  const Y = "#F5C518";
  return (
    <footer style={{ background: "#050505", borderTop: "1px solid #1a1a1a", marginTop: 0 }}>
      {/* Ticker */}
      <div style={{ background: Y, overflow: "hidden", padding: "0.6rem 0" }}>
        <div className="ticker-inner" style={{ color: "#0a0a0a", fontFamily: "'Bebas Neue', cursive", fontSize: "1rem", letterSpacing: "0.15em" }}>
          {Array(6).fill("AFRIDRIVE • NAIROBI • CAR HIRE • BUY & SELL • CHAUFFEUR • IMPORT • PRE-PURCHASE INSPECTION • ").map((t, i) => (
            <span key={i} style={{ paddingRight: 40 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 1.5rem 2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "3rem" }}>
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.25rem" }}>
            <div style={{ width: 32, height: 32, background: Y, clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
            <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.5rem", letterSpacing: "0.05em" }}>
              AFRI<span style={{ color: Y }}>DRIVE</span>
            </span>
          </div>
          <p style={{ color: "#888", fontSize: "0.9rem", lineHeight: 1.7, fontFamily: "'Inter', sans-serif" }}>
            Your trusted vehicle partner in Nairobi. Buying, hiring, and moving you forward — in style.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: "1.25rem" }}>
            {["facebook", "instagram", "twitter"].map(s => (
              <div key={s} style={{ width: 36, height: 36, background: "#1a1a1a", border: "1px solid #2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "border-color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = Y}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}>
                <span style={{ color: "#888", fontSize: "0.7rem", textTransform: "uppercase", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>{s[0].toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", letterSpacing: "0.1em", marginBottom: "1rem", color: Y }}>Services</h4>
          {[
            { label: "Buy & Sell Vehicles", path: "/buy-sell" },
            { label: "Car Hire & Leasing", path: "/car-hire" },
            { label: "Chauffeur Services", path: "/chauffeur" },
            { label: "Import on Behalf", path: "/import" },
            { label: "Pre-Purchase Inspection", path: "/pre-purchase" },
          ].map(s => (
            <Link key={s.path} to={s.path} style={{ display: "block", color: "#888", fontSize: "0.88rem", fontFamily: "'Rajdhani', sans-serif", textDecoration: "none", padding: "0.3rem 0", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = Y}
              onMouseLeave={e => e.currentTarget.style.color = "#888"}>
              → {s.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", letterSpacing: "0.1em", marginBottom: "1rem", color: Y }}>Contact Us</h4>
          {[
            { icon: "📍", text: "Nairobi, Kasarani" },
            { icon: "📞", text: "0743 193 529" },
            { icon: "📧", text: "afridrivecarhiretours@gmail.com" },
            { icon: "🕐", text: "Mon–Sat: 8AM – 6PM" },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: "0.75rem", alignItems: "flex-start" }}>
              <span style={{ fontSize: "0.9rem" }}>{c.icon}</span>
              <span style={{ color: "#888", fontSize: "0.88rem", fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>{c.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: "1px solid #1a1a1a", padding: "1.5rem", textAlign: "center" }}>
        <p style={{ color: "#444", fontSize: "0.8rem", fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.1em" }}>
          © 2025 AFRIDRIVE CAR HIRE & TOURS • ALL RIGHTS RESERVED • NAIROBI, KENYA
        </p>
      </div>
    </footer>
  );
}
