import { useParams, Link, useNavigate } from "react-router-dom";
import { vehicles, formatPrice } from "../data/vehicles";

const Y = "#F5C518";
const B = "#0a0a0a";

export default function VehicleDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const vehicle = vehicles.find(v => v.id === parseInt(id));

  if (!vehicle) return (
    <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
      <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", color: "#333" }}>Vehicle Not Found</h2>
      <Link to="/buy-sell" style={{ color: Y, fontFamily: "'Rajdhani', sans-serif" }}>← Back to Listings</Link>
    </div>
  );

  const similar = vehicles.filter(v => v.id !== vehicle.id && v.type === vehicle.type).slice(0, 3);

  return (
    <>
      {/* Back nav */}
      <div style={{ background: "#080808", borderBottom: "1px solid #1a1a1a", padding: "1rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => nav(-1)} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.85rem", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6 }}>
            ← Back
          </button>
          <span style={{ color: "#333" }}>|</span>
          <span style={{ color: "#555", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.85rem" }}>{vehicle.name}</span>
        </div>
      </div>

      {/* Main */}
      <section style={{ background: "#060606", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "4rem" }}>
          {/* Image */}
          <div>
            <div style={{ position: "relative", overflow: "hidden" }}>
              <img src={vehicle.image} alt={vehicle.name} style={{ width: "100%", height: 480, objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", top: 16, left: 16 }}>
                <span style={{ background: vehicle.status === "sale" ? Y : "#1a6b3a", color: vehicle.status === "sale" ? B : "#fff", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.35rem 1rem", clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}>
                  {vehicle.status === "sale" ? "For Sale" : "For Hire"}
                </span>
              </div>
            </div>

            {/* Specs row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "#1a1a1a", marginTop: "1px" }}>
              {[
                { label: "Year", value: vehicle.year },
                { label: "Mileage", value: `${vehicle.mileage.toLocaleString()} km` },
                { label: "Fuel", value: vehicle.fuel },
                { label: "Gearbox", value: vehicle.transmission },
              ].map((s, i) => (
                <div key={i} style={{ background: "#0f0f0f", padding: "1rem", textAlign: "center" }}>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#555", marginBottom: "0.25rem" }}>{s.label}</p>
                  <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.15rem", color: "#f8f8f8", letterSpacing: "0.05em" }}>{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: "0.75rem" }}>
              <span style={{ background: "#1a1a1a", color: "#888", fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.25rem 0.75rem", border: "1px solid #2a2a2a" }}>{vehicle.type}</span>
            </div>
            <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "0.04em", color: "#f8f8f8", lineHeight: 1, marginBottom: "1.25rem" }}>{vehicle.name}</h1>

            <div style={{ borderLeft: `4px solid ${Y}`, paddingLeft: "1.25rem", marginBottom: "2rem" }}>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#555", marginBottom: "0.25rem" }}>
                {vehicle.status === "sale" ? "Asking Price" : "Daily Rate from"}
              </p>
              <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2.8rem", color: Y, letterSpacing: "0.04em", lineHeight: 1 }}>
                {vehicle.status === "sale" ? formatPrice(vehicle.price) : formatPrice(vehicle.dailyRate)}
              </p>
              {vehicle.status === "hire" && <p style={{ color: "#555", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", letterSpacing: "0.1em" }}>per day</p>}
            </div>

            <p style={{ color: "#888", fontFamily: "'Inter', sans-serif", fontSize: "0.92rem", lineHeight: 1.8, marginBottom: "2rem" }}>{vehicle.description}</p>

            {/* Features */}
            <div style={{ marginBottom: "2rem" }}>
              <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", color: Y, letterSpacing: "0.1em", marginBottom: "1rem" }}>KEY FEATURES</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                {vehicle.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ color: Y, fontSize: "0.75rem" }}>◆</span>
                    <span style={{ color: "#bbb", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="tel:0743193529" style={{ background: Y, color: B, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "1rem 2rem", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.88rem", textAlign: "center", display: "block" }}>
                📞 Call: 0743 193 529
              </a>
              <a href="https://wa.me/254743193529" target="_blank" rel="noopener noreferrer" style={{ background: "#0d2b12", border: "1px solid #1a5a1a", color: "#5fdd5f", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.9rem 2rem", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.88rem", textAlign: "center", display: "block" }}>
                💬 WhatsApp Enquiry
              </a>
              <a href="mailto:afridrivecarhiretours@gmail.com" style={{ background: "transparent", border: "1px solid #2a2a2a", color: "#888", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.9rem 2rem", clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.88rem", textAlign: "center", display: "block" }}>
                📧 Email Enquiry
              </a>
            </div>

            <p style={{ color: "#444", fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", marginTop: "1.25rem", textAlign: "center" }}>📍 Afridrive | Kasarani, Nairobi</p>
          </div>
        </div>
      </section>

      {/* Similar vehicles */}
      {similar.length > 0 && (
        <section style={{ background: "#080808", padding: "4rem 1.5rem", borderTop: "1px solid #1a1a1a" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.8rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "2rem" }}>
              Similar Vehicles <span style={{ color: Y }}>You May Like</span>
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
              {similar.map(v => (
                <div key={v.id} className="vehicle-card" onClick={() => { nav(`/vehicle/${v.id}`); window.scrollTo(0,0); }}>
                  <div style={{ overflow: "hidden", height: 180 }}>
                    <img src={v.image} alt={v.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "1rem" }}>
                    <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>{v.name}</h3>
                    <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.3rem", color: Y }}>{v.status === "sale" ? formatPrice(v.price) : `${formatPrice(v.dailyRate)}/day`}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`@media(max-width:900px){section>div[style*="1.2fr 1fr"]{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
