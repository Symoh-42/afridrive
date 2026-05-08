import PageHero from "../components/PageHero";
import ContactCTA from "../components/ContactCTA";

const Y = "#F5C518";

const steps = [
  { num: "01", title: "Tell Us What You Want", desc: "Share the make, model, year range, budget, and any specific features. We'll search the global market for the best match." },
  { num: "02", title: "We Source & Verify", desc: "Our network of trusted dealers in Japan, UAE, UK, and Germany means we find quality vehicles at the right price — and verify their condition before purchase." },
  { num: "03", title: "We Handle the Import", desc: "From payment to shipping, customs clearance, KEBS inspection, and NTSA registration — we manage every step of the import process." },
  { num: "04", title: "You Drive", desc: "Once cleared and registered, your vehicle is delivered to you in Nairobi. We'll also assist with insurance and number plates." },
];

const sources = [
  { country: "🇯🇵 Japan", notes: "Best value, well-maintained used vehicles with low mileage." },
  { country: "🇦🇪 UAE (Dubai)", notes: "Low-duty imports, great for SUVs and luxury vehicles." },
  { country: "🇬🇧 United Kingdom", notes: "Right-hand drive, European-spec vehicles." },
  { country: "🇩🇪 Germany", notes: "Premium brands direct from the source — BMW, Mercedes, VW." },
];

export default function Import() {
  return (
    <>
      <PageHero
        tag="Global Sourcing"
        title="IMPORT ON BEHALF"
        subtitle="Want a specific car not available locally? We source it globally and import it seamlessly."
        bgImage="https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=1400&auto=format&fit=crop"
      />

      {/* Why import */}
      <section style={{ background: "#060606", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Why Import?</p>
            <div style={{ width: 50, height: 3, background: Y, margin: "0.75rem 0 1.25rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em", marginBottom: "1.25rem" }}>GET EXACTLY<br />WHAT YOU WANT</h2>
            <p style={{ color: "#888", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              The local market has limitations. If you want a specific trim level, color, or model that isn't available in Kenya, importing is the answer. We've helped hundreds of clients get their dream car at prices that beat the local market.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {["Access to global inventory", "Save up to 40% vs local prices", "Full customs and duty management", "Factory specifications available", "Warranty options in some cases"].map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 6, height: 6, background: Y, flexShrink: 0, rotate: "45deg" }} />
                  <span style={{ color: "#bbb", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.92rem" }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ background: "#111", border: "1px solid #222", padding: "2rem" }}>
              <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", color: Y, letterSpacing: "0.05em", marginBottom: "1.5rem" }}>Import Sources</h3>
              {sources.map((s, i) => (
                <div key={i} style={{ padding: "1rem 0", borderBottom: i < sources.length - 1 ? "1px solid #1e1e1e" : "none" }}>
                  <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>{s.country}</p>
                  <p style={{ color: "#666", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{s.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ background: "#080808", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, letterSpacing: "0.35em", textTransform: "uppercase", fontSize: "0.72rem", color: Y, marginBottom: "0.5rem" }}>Our Process</p>
            <div style={{ width: 50, height: 3, background: Y, margin: "0.75rem auto 1.25rem" }} />
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", color: "#f8f8f8", letterSpacing: "0.04em" }}>How It Works</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem" }}>
            {steps.map((s, i) => (
              <div key={i} style={{ position: "relative" }}>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "4rem", color: "rgba(245,197,24,0.08)", letterSpacing: "0.05em", lineHeight: 1, marginBottom: "-1.5rem" }}>{s.num}</div>
                <div style={{ background: "#111", border: "1px solid #222", borderTop: `3px solid ${Y}`, padding: "1.5rem" }}>
                  <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", color: "#f8f8f8", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>{s.title}</h3>
                  <p style={{ color: "#777", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA title="Start Your Import Today" subtitle="Tell us what you're looking for and we'll get the process started immediately." />
      <style>{`@media(max-width:768px){section>div[style*="1fr 1fr"]{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
