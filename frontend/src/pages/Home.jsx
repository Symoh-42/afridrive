import { Link } from "react-router-dom";
import { vehicles } from "../data/vehicles";
import VehicleCard from "../components/VehicleCard";

const Y = "#F5C518";
const B = "#0a0a0a";

const services = [
  { icon: "🚗", title: "Buy & Sell", desc: "Browse our curated inventory or list your vehicle. Fair prices, zero hassle.", path: "/buy-sell" },
  { icon: "🔑", title: "Car Hire & Leasing", desc: "Short or long-term hire. Self-drive and corporate fleet packages available.", path: "/car-hire" },
  { icon: "👔", title: "Chauffeur Services", desc: "Airport pickups, executive transfers, and local rides in premium vehicles.", path: "/chauffeur" },
  { icon: "🚢", title: "Import on Behalf", desc: "We handle the full import process — from sourcing to duty clearance.", path: "/import" },
  { icon: "🔍", title: "Pre-Purchase Inspection", desc: "Don't buy blind. Let our experts inspect any vehicle before you commit.", path: "/pre-purchase" },
];

const stats = [
  { value: "500+", label: "Vehicles Transacted" },
  { value: "8+", label: "Years in Business" },
  { value: "1000+", label: "Happy Clients" },
  { value: "24/7", label: "Customer Support" },
];

export default function Home() {
  const featured = vehicles.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&auto=format&fit=crop)", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.2)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(108deg, rgba(10,10,10,0.98) 48%, rgba(10,10,10,0.55) 100%)" }} />

        {/* Decorative lines */}
        <div style={{ position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)", width: 400, height: 400, border: `1px solid ${Y}`, opacity: 0.06, rotate: "45deg" }} />
        <div style={{ position: "absolute", right: "12%", top: "50%", transform: "translateY(-50%)", width: 250, height: 250, border: `1px solid ${Y}`, opacity: 0.1, rotate: "45deg" }} />

        <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem", width: "100%" }}>
          <div style={{ maxWidth: 700 }}>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.4em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "1rem", opacity: 0 }} className="animate-fade-up">
              Nairobi's Premier Vehicle Partner
            </p>
            <div style={{ width: 60, height: 3, background: Y, marginBottom: "1.5rem", opacity: 0 }} className="animate-fade-up delay-1" />
            <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(3.5rem, 9vw, 7rem)", letterSpacing: "0.02em", lineHeight: 0.95, color: "#f8f8f8", marginBottom: "1.5rem", opacity: 0 }} className="animate-fade-up delay-2">
              DRIVE YOUR<br /><span style={{ color: Y }}>AMBITION</span><br />FORWARD
            </h1>
            <p style={{ color: "#aaa", fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: 500, opacity: 0 }} className="animate-fade-up delay-3">
              From buying and selling to chauffeur services and vehicle imports — Afridrive is your one-stop automotive partner in Nairobi.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", opacity: 0 }} className="animate-fade-up delay-4">
              <Link to="/buy-sell" style={{ background: Y, color: B, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.9rem 2.5rem", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.9rem", transition: "background 0.2s" }}>Browse Vehicles</Link>
              <Link to="/contact" style={{ background: "transparent", color: Y, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.85rem 2.5rem", border: `2px solid ${Y}`, clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.9rem", transition: "all 0.2s" }}>Get In Touch</Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(245,197,24,0.04)", borderTop: "1px solid rgba(245,197,24,0.15)", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ padding: "1.5rem", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(245,197,24,0.1)" : "none" }}>
              <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", color: Y, letterSpacing: "0.06em" }}>{s.value}</p>
              <p style={{ color: "#666", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ background: "#080808", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>What We Offer</p>
            <div style={{ width: 50, height: 3, background: Y, marginBottom: "1rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#f8f8f8", letterSpacing: "0.04em" }}>Our Services</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {services.map((s, i) => (
              <Link key={i} to={s.path} style={{ textDecoration: "none" }}>
                <div className="card" style={{ padding: "2rem 1.5rem", height: "100%", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = Y; e.currentTarget.style.transform = "translateY(-6px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.transform = ""; }}>
                  <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 3, background: Y, transform: "scaleX(0)", transformOrigin: "left", transition: "transform 0.3s" }} className="service-line" />
                  <span style={{ fontSize: "2rem", display: "block", marginBottom: "1rem" }}>{s.icon}</span>
                  <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", letterSpacing: "0.05em", color: "#f8f8f8", marginBottom: "0.75rem" }}>{s.title}</h3>
                  <p style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", lineHeight: 1.7 }}>{s.desc}</p>
                  <p style={{ marginTop: "1.25rem", color: Y, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Learn More →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED VEHICLES */}
      <section style={{ background: "#060606", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Hand-Picked for You</p>
              <div style={{ width: 50, height: 3, background: Y, marginBottom: "1rem" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#f8f8f8", letterSpacing: "0.04em" }}>Featured Vehicles</h2>
            </div>
            <Link to="/buy-sell" style={{ color: Y, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>View All →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {featured.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        </div>
      </section>

      {/* WHY AFRIDRIVE */}
      <section style={{ background: Y, padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.72rem", color: B, opacity: 0.6, marginBottom: "0.5rem" }}>Why Choose Us</p>
            <div style={{ width: 50, height: 3, background: B, marginBottom: "1rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: B, letterSpacing: "0.04em", marginBottom: "1.5rem" }}>NAIROBI'S MOST TRUSTED<br />VEHICLE PARTNER</h2>
            <p style={{ color: "#333", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", lineHeight: 1.8 }}>
              With over 8 years in the industry, Afridrive has built a reputation for transparency, quality, and exceptional service. Whether you're purchasing your first car, importing a vehicle, or need reliable transport — we've got you covered.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {[
              { icon: "✅", title: "Verified Vehicles", desc: "Every car we sell or hire is inspected and verified." },
              { icon: "💰", title: "Fair Pricing", desc: "Market-competitive rates with no hidden fees." },
              { icon: "📋", title: "Full Documentation", desc: "We handle all paperwork, import duties, and transfers." },
              { icon: "🤝", title: "After-Sale Support", desc: "We stay with you long after the deal is done." },
            ].map((f, i) => (
              <div key={i} style={{ background: "rgba(10,10,10,0.08)", padding: "1.5rem", border: "1px solid rgba(10,10,10,0.1)" }}>
                <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "0.75rem" }}>{f.icon}</span>
                <h4 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", color: B, letterSpacing: "0.05em", marginBottom: "0.4rem" }}>{f.title}</h4>
                <p style={{ color: "#444", fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section style={{ background: "#0a0a0a", padding: "3rem 1.5rem", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", color: "#f8f8f8", letterSpacing: "0.05em" }}>Ready to Move Forward?</h3>
            <p style={{ color: "#666", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>Talk to our team today — no pressure, just great advice.</p>
          </div>
          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[{ icon: "📞", label: "Call Us", value: "0743 193 529" }, { icon: "📧", label: "Email Us", value: "afridrivecarhiretours@gmail.com" }, { icon: "📍", label: "Find Us", value: "Kasarani, Nairobi" }].map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: "1.4rem" }}>{c.icon}</span>
                <div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: Y }}>{c.label}</p>
                  <p style={{ color: "#aaa", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
