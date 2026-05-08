import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const services = [
  { label: "Buy & Sell", path: "/buy-sell" },
  { label: "Car Hire & Leasing", path: "/car-hire" },
  { label: "Chauffeur Services", path: "/chauffeur" },
  { label: "Import on Behalf", path: "/import" },
  { label: "Pre-Purchase Inspection", path: "/pre-purchase" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const { pathname } = useLocation();

  const linkStyle = (path) => ({
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    fontSize: "0.82rem",
    color: pathname === path ? "#F5C518" : "#f8f8f8",
    textDecoration: "none",
    transition: "color 0.2s",
    position: "relative",
  });

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: "rgba(10,10,10,0.96)", borderBottom: "1px solid #1e1e1e", backdropFilter: "blur(16px)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 38, height: 38, background: "#F5C518", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", flexShrink: 0 }} />
          <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.7rem", letterSpacing: "0.05em", color: "#f8f8f8" }}>
            AFRI<span style={{ color: "#F5C518" }}>DRIVE</span>
          </span>
        </Link>

        {/* Desktop */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="desktop-nav">
          <Link to="/" style={linkStyle("/")}>Home</Link>

          <div style={{ position: "relative" }}
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}>
            <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.82rem", color: "#f8f8f8", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#F5C518"}
              onMouseLeave={e => e.currentTarget.style.color = "#f8f8f8"}>
              Services ▾
            </button>
            {dropOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 14px)", left: "50%", transform: "translateX(-50%)", background: "#0f0f0f", border: "1px solid #2a2a2a", borderTop: "2px solid #F5C518", minWidth: 220, zIndex: 999 }}>
                {services.map(s => (
                  <Link key={s.path} to={s.path}
                    style={{ display: "block", padding: "0.8rem 1.25rem", fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.78rem", color: pathname === s.path ? "#F5C518" : "#ccc", textDecoration: "none", borderBottom: "1px solid #1a1a1a", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.color = "#F5C518"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.color = pathname === s.path ? "#F5C518" : "#ccc"; }}>
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/contact" style={linkStyle("/contact")}>Contact</Link>
          <Link to="/buy-sell" style={{ background: "#F5C518", color: "#0a0a0a", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.5rem 1.5rem", clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)", textDecoration: "none", fontSize: "0.8rem", transition: "background 0.2s" }}>Browse Cars</Link>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "#F5C518", cursor: "pointer", display: "none" }} className="mobile-menu-btn">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "#0a0a0a", borderTop: "2px solid #F5C518", padding: "0.5rem 1.5rem 1rem" }}>
          {[{ label: "Home", path: "/" }, ...services, { label: "Contact", path: "/contact" }].map(s => (
            <Link key={s.path} to={s.path} onClick={() => setOpen(false)}
              style={{ display: "block", padding: "0.7rem 0", fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.9rem", color: pathname === s.path ? "#F5C518" : "#ccc", textDecoration: "none", borderBottom: "1px solid #1a1a1a" }}>
              {s.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
