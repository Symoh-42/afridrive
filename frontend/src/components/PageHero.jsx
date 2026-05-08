export default function PageHero({ tag, title, subtitle, bgImage }) {
  const Y = "#F5C518";
  return (
    <section style={{ position: "relative", minHeight: 380, display: "flex", alignItems: "center", overflow: "hidden" }}>
      {bgImage && (
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.22)" }} />
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(10,10,10,0.98) 45%, rgba(10,10,10,0.7) 100%)" }} />
      <div style={{ position: "absolute", right: -60, top: "50%", width: 320, height: 320, border: `2px solid ${Y}`, opacity: 0.07, transform: "translateY(-50%) rotate(45deg)" }} />
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "5rem 1.5rem 4rem" }}>
        <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.75rem" }}>{tag}</p>
        <div style={{ width: 50, height: 3, background: Y, marginBottom: "1.25rem" }} />
        <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "0.03em", lineHeight: 1, color: "#f8f8f8", marginBottom: "1rem" }}>{title}</h1>
        {subtitle && <p style={{ color: "#aaa", fontSize: "1.05rem", fontFamily: "'Inter', sans-serif", maxWidth: 520, lineHeight: 1.7 }}>{subtitle}</p>}
      </div>
    </section>
  );
}
