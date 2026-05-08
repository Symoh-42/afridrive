import { useNavigate } from "react-router-dom";
import { formatPrice } from "../data/vehicles";

const Y = "#F5C518";

export default function VehicleCard({ vehicle }) {
  const nav = useNavigate();
  return (
    <div className="vehicle-card" onClick={() => nav(`/vehicle/${vehicle.id}`)} style={{ borderRadius: 2 }}>
      <div style={{ position: "relative", overflow: "hidden", height: 200 }}>
        <img src={vehicle.image} alt={vehicle.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 12, left: 12 }}>
          <span style={{ background: vehicle.status === "sale" ? Y : "#1a6b3a", color: vehicle.status === "sale" ? "#0a0a0a" : "#fff", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.25rem 0.75rem", clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}>
            {vehicle.status === "sale" ? "For Sale" : "For Hire"}
          </span>
        </div>
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <span style={{ background: "rgba(10,10,10,0.85)", color: "#ccc", fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.08em", padding: "0.25rem 0.6rem", border: "1px solid #333" }}>
            {vehicle.type}
          </span>
        </div>
      </div>
      <div style={{ padding: "1.25rem" }}>
        <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.3rem", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>{vehicle.name}</h3>
        <div style={{ display: "flex", gap: 16, marginBottom: "1rem" }}>
          {[vehicle.year, vehicle.fuel, vehicle.transmission].map((v, i) => (
            <span key={i} style={{ color: "#888", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.8rem", fontWeight: 500 }}>{v}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "#666", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {vehicle.status === "sale" ? "Asking Price" : "From / Day"}
            </p>
            <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.35rem", color: Y, letterSpacing: "0.04em" }}>
              {vehicle.status === "sale" ? formatPrice(vehicle.price) : formatPrice(vehicle.dailyRate)}
            </p>
          </div>
          <span style={{ color: Y, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>View →</span>
        </div>
      </div>
    </div>
  );
}
