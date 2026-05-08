import { useState } from "react";
import { vehicles } from "../data/vehicles";
import VehicleCard from "../components/VehicleCard";
import PageHero from "../components/PageHero";
import ContactCTA from "../components/ContactCTA";

const Y = "#F5C518";

export default function BuySell() {
  const [filter, setFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const types = ["all", ...new Set(vehicles.map(v => v.type))];
  const filtered = vehicles.filter(v => {
    const statusMatch = filter === "all" || v.status === filter;
    const typeMatch = typeFilter === "all" || v.type === typeFilter;
    return statusMatch && typeMatch;
  });

  const btnStyle = (active) => ({
    background: active ? Y : "transparent",
    color: active ? "#0a0a0a" : "#888",
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    fontSize: "0.78rem",
    padding: "0.5rem 1.25rem",
    border: `1px solid ${active ? Y : "#333"}`,
    cursor: "pointer",
    transition: "all 0.2s",
    clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)",
  });

  return (
    <>
      <PageHero tag="Vehicle Marketplace" title="BUY & SELL VEHICLES" subtitle="Browse our curated inventory of quality vehicles. Every car verified, every deal transparent." bgImage="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1400&auto=format&fit=crop" />

      <section style={{ background: "#080808", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {/* Selling CTA banner */}
          <div style={{ background: "#111", border: "1px solid #2a2a2a", borderLeft: `4px solid ${Y}`, padding: "1.5rem 2rem", marginBottom: "2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", letterSpacing: "0.05em", color: "#f8f8f8" }}>Selling Your Vehicle?</h3>
              <p style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.88rem" }}>We buy directly or list on your behalf. Fast, fair, and hassle-free.</p>
            </div>
            <a href="tel:0743193529" style={{ background: Y, color: "#0a0a0a", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.65rem 1.75rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.82rem", whiteSpace: "nowrap" }}>Talk to Us</a>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", gap: "1rem", marginBottom: "2.5rem", flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {["all", "sale", "hire"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={btnStyle(filter === f)}>
                  {f === "all" ? "All" : f === "sale" ? "For Sale" : "For Hire"}
                </button>
              ))}
            </div>
            <div style={{ width: 1, height: 28, background: "#2a2a2a" }} />
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {types.map(t => (
                <button key={t} onClick={() => setTypeFilter(t)} style={{ ...btnStyle(typeFilter === t), fontSize: "0.72rem" }}>
                  {t === "all" ? "All Types" : t}
                </button>
              ))}
            </div>
            <p style={{ marginLeft: "auto", color: "#555", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", letterSpacing: "0.08em" }}>{filtered.length} vehicles found</p>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {filtered.map(v => <VehicleCard key={v.id} vehicle={v} />)}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "5rem 0" }}>
              <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.5rem", color: "#333" }}>No vehicles match your filters</p>
            </div>
          )}
        </div>
      </section>
      <ContactCTA title="Can't Find What You're Looking For?" subtitle="Tell us what you need and we'll source it for you. We have an extensive network." />
    </>
  );
}
