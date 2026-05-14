import React, { useState, useEffect, useRef } from 'react';
import { useState, useEffect, useRef } from "react";

const BLUE = "#002C5F";
const RED = "#E2001A";
const LIGHT_GRAY = "#F4F5F7";
const MID_GRAY = "#8A8F99";

const TRACKING_DATA = {
  "CMA-789-COL": {
    status: "In Transit",
    trackingCode: "CMA-789-COL",
    sender: { name: "Min Jun", location: "London, UK" },
    receiver: { name: "Amira Luisa Gutierrez", location: "Barranquilla, Colombia" },
    weight: "23 kg",
    deliveryDate: "26 June 2025",
    warehouseStage: "Logistics Warehouse",
    origin: "London, UK",
    destination: "Barranquilla, Colombia",
    steps: [
      { label: "Order Confirmed", done: true },
      { label: "Picked Up", done: true },
      { label: "Logistics Warehouse", done: true, active: true },
      { label: "Customs Clearance", done: false },
      { label: "In Transit", done: false },
      { label: "Delivered", done: false },
    ],
  },
};

const NAV_LINKS = [
  { label: "Industries", href: "https://www.cma-cgm.com/industries" },
  { label: "Shipping", href: "https://www.cma-cgm.com/shipping" },
  { label: "End-to-End Solutions", href: "https://www.cma-cgm.com/logistics" },
  { label: "Air Freight", href: "https://www.cma-cgm.com/air-freight" },
  { label: "News", href: "https://www.cma-cgm.com/news" },
];

const NEWS = [
  { date: "13/05/26", title: "PSS – From South China to East Africa", href: "https://www.cma-cgm.com/news" },
  { date: "13/05/26", title: "PSS – From Central & North China to Kenya", href: "https://www.cma-cgm.com/news" },
  { date: "13/05/26", title: "PCS to Freetown, Sierra Leone", href: "https://www.cma-cgm.com/news" },
  { date: "06/03/26", title: "Annual Financial Results 2025", href: "https://www.cma-cgm.com/news" },
];

const SERVICES = [
  {
    category: "SHIPPING",
    items: [
      { label: "SHIPPING LINES", img: "https://www.cma-cgm.com/assets/public/images/1806CCJACQUESAADE-HD-046.jpg?VersionId=MJH42Oc6im8O9zApdPTorRU2GyTNvrB5", href: "https://www.cma-cgm.com/shipping" },
      { label: "CMA CGM+: OUR RANGE OF DEDICATED SERVICES", img: "https://www.cma-cgm.com/assets/public/images/KV%20cc%2B.png?VersionId=neWLYfHR.By_Xd8FNiDYu1j2PJe8P31S", href: "https://www.cma-cgm.com/shipping" },
    ],
  },
  {
    category: "LOGISTICS",
    items: [
      { label: "LOGISTICS SERVICES", img: "https://www.cma-cgm.com/assets/public/images/_NSU4056e-2.jpg?VersionId=LkyRs2urUiek_np_iaBa0pxT52LTCG7H", href: "https://www.cma-cgm.com/logistics" },
      { label: "INTERMODAL SOLUTIONS", img: "https://www.cma-cgm.com/assets/public/images/Rail%202.png?VersionId=d9whfyRKBlE6B_rV11sSBYSB8X4ChJqd", href: "https://www.cma-cgm.com/logistics" },
    ],
  },
  {
    category: "AIR FREIGHT",
    items: [
      { label: "SCHEDULED FLIGHTS", img: "https://www.cma-cgm.com/assets/public/images/CCAC%202.png?VersionId=C57VT2Zy1WyDApVqQO5yyfGzdVX8btqB", href: "https://www.cma-cgm.com/air-freight" },
      { label: "CHARTERS", img: "https://www.cma-cgm.com/assets/public/images/CCAC%201.png?VersionId=CTk8YJL3F1fzn_cCJwEmyFPj5HwYS8e4", href: "https://www.cma-cgm.com/air-freight" },
    ],
  },
];

function Header({ onTrackClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: "white", boxShadow: "0 2px 12px rgba(0,44,95,0.08)" }}>
      <div style={{ background: BLUE, padding: "6px 40px", display: "flex", justifyContent: "flex-end", gap: 28, alignItems: "center" }}>
        {["About us", "Find your local offices", "My Customer Service", "Guides", "Corporate website"].map(l => (
          <a key={l} href="https://www.cma-cgm.com" target="_blank" rel="noopener noreferrer"
            style={{ color: "rgba(255,255,255,0.82)", fontSize: 12, textDecoration: "none", letterSpacing: "0.02em", transition: "color 0.2s" }}
            onMouseOver={e => e.target.style.color = "#fff"}
            onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.82)"}
          >{l}</a>
        ))}
        <span style={{ color: "rgba(255,255,255,0.82)", fontSize: 12 }}>English ∨</span>
      </div>
      <div style={{ padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <a href="https://www.cma-cgm.com" target="_blank" rel="noopener noreferrer">
          <img src="https://www.cma-cgm.com/Images-pxp/v3-1/logo/CMACGM-h57.svg" alt="CMA CGM" style={{ height: 44 }} />
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: 2 }}>
          {NAV_LINKS.map((l, i) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              style={{
                color: BLUE, fontSize: 14, fontWeight: 500, textDecoration: "none",
                padding: "0 18px", height: 72, display: "flex", alignItems: "center",
                borderLeft: i > 0 ? "1px solid #ddd" : "none",
                borderRight: i === NAV_LINKS.length - 1 ? "1px solid #ddd" : "none",
                transition: "color 0.2s",
              }}
              onMouseOver={e => e.currentTarget.style.color = RED}
              onMouseOut={e => e.currentTarget.style.color = BLUE}
            >{l.label}</a>
          ))}
          <a href="https://www.cma-cgm.com/mycma-cgm" target="_blank" rel="noopener noreferrer"
            style={{ marginLeft: 20, display: "flex", alignItems: "center", gap: 8, color: BLUE, textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            My CMA CGM
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection({ trackInput, setTrackInput, onTrack, loading }) {
  return (
    <section style={{ position: "relative", minHeight: 520, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <img
        src="https://www.cma-cgm.com/assets/public/images/1806CCJACQUESAADE-HD-046.jpg?VersionId=MJH42Oc6im8O9zApdPTorRU2GyTNvrB5"
        alt="CMA CGM Ship"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
      />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,44,95,0.82) 0%, rgba(0,44,95,0.45) 60%, transparent 100%)" }} />
      <div style={{ position: "relative", zIndex: 1, padding: "0 40px", display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <div>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Middle East Situation</p>
          <h1 style={{ color: "white", fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginBottom: 32, maxWidth: 480 }}>Better Ways to Move the World</h1>
          <a href="https://www.cma-cgm.com/news" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", background: RED, color: "white", padding: "14px 28px", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: "0.04em", transition: "background 0.2s" }}
            onMouseOver={e => e.currentTarget.style.background = "#b5001a"}
            onMouseOut={e => e.currentTarget.style.background = RED}
          >Enter our Newsroom</a>
        </div>
        <div style={{ background: "white", padding: "36px 32px", minWidth: 400, boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}>
          <div style={{ display: "flex", gap: 24, borderBottom: "2px solid #eee", marginBottom: 24 }}>
            {["TRACKING", "SCHEDULE", "PRICE"].map((t, i) => (
              <button key={t} style={{ background: "none", border: "none", cursor: "pointer", padding: "0 0 12px", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", color: i === 0 ? BLUE : MID_GRAY, borderBottom: i === 0 ? `2px solid ${RED}` : "2px solid transparent", marginBottom: -2 }}
                onClick={() => i !== 0 && alert("Please use the TRACKING tab to track your shipment.")}
              >{t}</button>
            ))}
          </div>
          <label style={{ display: "block", fontSize: 13, color: BLUE, fontWeight: 500, marginBottom: 8 }}>Container, Bill of lading or Booking Number</label>
          <input
            value={trackInput}
            onChange={e => setTrackInput(e.target.value)}
            placeholder="ex: CMA-789-COL"
            onKeyDown={e => e.key === "Enter" && onTrack()}
            style={{ width: "100%", border: "1px solid #cdd2dc", padding: "12px 14px", fontSize: 14, color: BLUE, outline: "none", boxSizing: "border-box", fontFamily: "inherit", marginBottom: 8 }}
          />
          <p style={{ fontSize: 11, color: MID_GRAY, marginBottom: 18 }}>To track up to three containers, please enter references separated by a comma.</p>
          <button onClick={onTrack} disabled={loading}
            style={{ width: "100%", background: RED, color: "white", border: "none", padding: "16px", fontSize: 15, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", letterSpacing: "0.04em", transition: "background 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
            onMouseOver={e => !loading && (e.currentTarget.style.background = "#b5001a")}
            onMouseOut={e => e.currentTarget.style.background = RED}
          >
            {loading ? (
              <>
                <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                Searching...
              </>
            ) : "Shipment Tracking"}
          </button>
        </div>
      </div>
    </section>
  );
}

function TrackingResult({ data, onClose }) {
  return (
    <section style={{ background: LIGHT_GRAY, padding: "60px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div>
            <p style={{ color: MID_GRAY, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Tracking Result</p>
            <h2 style={{ color: BLUE, fontSize: 28, fontWeight: 700, margin: 0 }}>Shipment Dashboard</h2>
          </div>
          <button onClick={onClose} style={{ background: "none", border: `1px solid ${BLUE}`, color: BLUE, padding: "8px 20px", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>← New Search</button>
        </div>

        {/* Status Banner */}
        <div style={{ background: "white", borderLeft: `6px solid #16a34a`, padding: "20px 28px", marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ background: "#f0fdf4", borderRadius: "50%", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M22 12A10 10 0 1 1 12 2"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <div>
              <p style={{ color: MID_GRAY, fontSize: 12, margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Current Status</p>
              <p style={{ color: "#16a34a", fontSize: 22, fontWeight: 700, margin: 0 }}>{data.status}</p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: MID_GRAY, fontSize: 12, margin: "0 0 2px" }}>Tracking Number</p>
            <p style={{ color: BLUE, fontSize: 18, fontWeight: 700, fontFamily: "monospace", margin: 0 }}>{data.trackingCode}</p>
          </div>
        </div>

        {/* Main Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
          {/* Sender/Receiver */}
          <div style={{ background: "white", padding: "28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <h3 style={{ color: BLUE, fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 24, paddingBottom: 12, borderBottom: "2px solid " + RED }}>Parties Involved</h3>
            <div style={{ display: "flex", gap: 20, marginBottom: 24, alignItems: "flex-start" }}>
              <div style={{ background: "#e8f0fa", borderRadius: "50%", width: 44, height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: BLUE }}>MJ</div>
              <div>
                <p style={{ color: MID_GRAY, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 4px" }}>Sender</p>
                <p style={{ color: BLUE, fontSize: 16, fontWeight: 600, margin: "0 0 2px" }}>{data.sender.name}</p>
                <p style={{ color: MID_GRAY, fontSize: 13, margin: 0 }}>📍 {data.sender.location}</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
              <div style={{ background: "#fde8ea", borderRadius: "50%", width: 44, height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: RED }}>AG</div>
              <div>
                <p style={{ color: MID_GRAY, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 4px" }}>Receiver</p>
                <p style={{ color: BLUE, fontSize: 16, fontWeight: 600, margin: "0 0 2px" }}>{data.receiver.name}</p>
                <p style={{ color: MID_GRAY, fontSize: 13, margin: 0 }}>📍 {data.receiver.location}</p>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div style={{ background: "white", padding: "28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <h3 style={{ color: BLUE, fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 24, paddingBottom: 12, borderBottom: "2px solid " + RED }}>Shipment Details</h3>
            {[
              { icon: "⚖️", label: "Weight", value: data.weight },
              { icon: "📦", label: "Origin", value: data.origin },
              { icon: "🏁", label: "Destination", value: data.destination },
              { icon: "📅", label: "Expected Delivery", value: data.deliveryDate },
            ].map(row => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f0f0f0" }}>
                <span style={{ color: MID_GRAY, fontSize: 13 }}>{row.icon} {row.label}</span>
                <span style={{ color: BLUE, fontSize: 14, fontWeight: 600 }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ background: "white", padding: "28px 32px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 24 }}>
          <h3 style={{ color: BLUE, fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 28, paddingBottom: 12, borderBottom: "2px solid " + RED }}>Shipment Progress</h3>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", position: "relative" }}>
            <div style={{ position: "absolute", top: 16, left: "8%", right: "8%", height: 3, background: "#e5e7eb", zIndex: 0 }}>
              <div style={{ width: `${(data.steps.filter(s => s.done).length / (data.steps.length - 1)) * 100}%`, height: "100%", background: "#16a34a", transition: "width 1s ease" }} />
            </div>
            {data.steps.map((step, i) => (
              <div key={step.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative", zIndex: 1 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: step.active ? RED : step.done ? "#16a34a" : "#e5e7eb",
                  border: step.active ? `3px solid ${RED}` : "none",
                  marginBottom: 10,
                }}>
                  {step.done && !step.active && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="m5 12 5 5L20 7"/></svg>}
                  {step.active && <div style={{ width: 10, height: 10, background: "white", borderRadius: "50%" }} />}
                </div>
                <p style={{ fontSize: 11, fontWeight: step.active ? 700 : 500, color: step.active ? RED : step.done ? "#16a34a" : MID_GRAY, textAlign: "center", maxWidth: 90, lineHeight: 1.3 }}>{step.label}</p>
              </div>
            ))}
          </div>
          {/* Warehouse Note */}
          <div style={{ marginTop: 28, background: "#fff7ed", border: "1px solid #fed7aa", padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2"><path d="M2 20V9l10-7 10 7v11H2z"/><path d="M9 20v-6h6v6"/></svg>
            <p style={{ color: "#9a3412", fontSize: 13, margin: 0, fontWeight: 500 }}>
              📦 Parcel is currently being processed at the <strong>{data.warehouseStage}</strong>. Estimated departure within 24–48 hours.
            </p>
          </div>
        </div>

        {/* Map */}
        <div style={{ background: "white", padding: "28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          <h3 style={{ color: BLUE, fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20, paddingBottom: 12, borderBottom: "2px solid " + RED }}>Route Map: Medellín → Barranquilla, Colombia</h3>
          <div style={{ borderRadius: 4, overflow: "hidden", border: "1px solid #e5e7eb" }}>
            <iframe
              title="Route Map"
              width="100%"
              height="400"
              frameBorder="0"
              style={{ display: "block" }}
              src="https://www.google.com/maps/embed/v1/directions?key=AIzaSyD-9tSrke72NouQQBUxCGKmkKqBgmBDIoo&origin=Carrera+43A+No+1+Sur+100+Medellin+Colombia&destination=Carrera+6+Calle+38B+58+Barranquilla+Colombia&mode=driving"
              allowFullScreen
            />
          </div>
          <p style={{ color: MID_GRAY, fontSize: 12, marginTop: 10, textAlign: "center" }}>
            Route: Carrera 43 A No. 1 Sur-100, Medellín → Carrera 6, Calle 38B-58, Barranquilla
          </p>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section style={{ padding: "80px 40px", background: "white" }}>
      <p style={{ color: MID_GRAY, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Our Solutions</p>
      <h2 style={{ color: BLUE, fontSize: 40, fontWeight: 700, marginBottom: 16 }}>What are your needs?</h2>
      <p style={{ color: "#4B5563", fontSize: 16, maxWidth: 780, lineHeight: 1.7, marginBottom: 56 }}>
        With a presence in over 170 countries through more than 400 local agencies, we design and deliver smart transport solutions that support your cargo across the entire supply chain.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, borderLeft: `4px solid ${RED}` }}>
        {SERVICES.map((cat, ci) => (
          <div key={cat.category} style={{ borderRight: ci < 2 ? "1px solid #e5e7eb" : "none", paddingLeft: 32, paddingRight: 24 }}>
            <p style={{ color: RED, fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", marginBottom: 24 }}>{cat.category}</p>
            {cat.items.map(item => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28, textDecoration: "none", transition: "opacity 0.2s" }}
                onMouseOver={e => e.currentTarget.style.opacity = "0.8"}
                onMouseOut={e => e.currentTarget.style.opacity = "1"}
              >
                <img src={item.img} alt={item.label} style={{ width: 88, height: 64, objectFit: "cover", flexShrink: 0 }}
                  onError={e => { e.target.style.background = LIGHT_GRAY; e.target.src = ""; }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ color: BLUE, fontSize: 13, fontWeight: 600, letterSpacing: "0.05em", lineHeight: 1.4, margin: "0 0 8px", textDecoration: "underline", textDecorationColor: BLUE }}>{item.label}</p>
                  <span style={{ color: RED, fontSize: 16 }}>↗</span>
                </div>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function NewsSection() {
  return (
    <section style={{ padding: "80px 40px", background: LIGHT_GRAY }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <p style={{ color: MID_GRAY, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Latest</p>
            <h2 style={{ color: BLUE, fontSize: 36, fontWeight: 700, margin: 0 }}>News & Updates</h2>
          </div>
          <a href="https://www.cma-cgm.com/news" target="_blank" rel="noopener noreferrer"
            style={{ color: RED, fontSize: 14, fontWeight: 600, textDecoration: "none", borderBottom: `2px solid ${RED}`, paddingBottom: 2 }}>View All News →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <a href="https://www.cma-cgm.com/news" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
            <img src="https://www.cma-cgm.com/assets/public/images/APL%20MERLIO%20LOS%20ANGELES.png?VersionId=yV0C7VbiJxDylV225jd4Cxm51bSJfdvI" alt="News" style={{ width: "100%", height: 240, objectFit: "cover", display: "block" }} />
            <div style={{ background: "white", padding: "24px" }}>
              <p style={{ color: RED, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 10px" }}>06/03/26 · NEWS</p>
              <h3 style={{ color: BLUE, fontSize: 22, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.3 }}>Annual Financial Results 2025</h3>
              <p style={{ color: MID_GRAY, fontSize: 13, margin: 0 }}>CMA CGM Group reports strong performance for fiscal year 2025, with continued investment in sustainable shipping solutions.</p>
            </div>
          </a>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {NEWS.slice(0, 3).map(n => (
              <a key={n.title} href={n.href} target="_blank" rel="noopener noreferrer"
                style={{ background: "white", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", textDecoration: "none", transition: "box-shadow 0.2s" }}
                onMouseOver={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,44,95,0.12)"}
                onMouseOut={e => e.currentTarget.style.boxShadow = "none"}
              >
                <div>
                  <p style={{ color: RED, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", margin: "0 0 6px" }}>{n.date}</p>
                  <p style={{ color: BLUE, fontSize: 15, fontWeight: 600, margin: 0 }}>{n.title}</p>
                </div>
                <span style={{ color: RED, fontSize: 20, flexShrink: 0, marginLeft: 12 }}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DigitalSection() {
  return (
    <section style={{ padding: "80px 40px", background: "white" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        {[
          {
            tag: "MY CMA CGM",
            img: "https://www.cma-cgm.com/assets/public/images/visual-push-mycma%20%281%29.png?VersionId=GlZlZFRwiti3O2JLV8X9BaGclJp9p.bf",
            title: "The fastest digital solution to book and manage your shipments",
            href: "https://www.cma-cgm.com/mycma-cgm",
          },
          {
            tag: "MY CUSTOMER SERVICE",
            img: "https://www.cma-cgm.com/assets/public/images/visual-push-contact%20%281%29_1.png?VersionId=G11J4s0yjk7sMUhShhfC84XCp5B.hQrA",
            title: "Any questions? We've got you covered. Discover My Customer Service portal.",
            href: "https://www.cma-cgm.com/mycs",
          },
        ].map(item => (
          <a key={item.tag} href={item.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none", transition: "transform 0.2s" }}
            onMouseOver={e => e.currentTarget.style.transform = "translateY(-4px)"}
            onMouseOut={e => e.currentTarget.style.transform = "none"}
          >
            <div style={{ position: "relative" }}>
              <img src={item.img} alt={item.tag} style={{ width: "100%", height: 280, objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", top: 20, left: 20, background: RED, color: "white", padding: "8px 16px", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em" }}>{item.tag}</div>
            </div>
            <div style={{ padding: "24px 0" }}>
              <p style={{ color: BLUE, fontSize: 20, fontWeight: 600, lineHeight: 1.4, textAlign: "center", margin: 0 }}>{item.title}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section style={{ padding: "80px 40px", background: BLUE }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>Who We Are</p>
        <h2 style={{ color: "white", fontSize: 38, fontWeight: 700, marginBottom: 24 }}>A World Leader in Shipping & Logistics</h2>
        <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 16, lineHeight: 1.9, marginBottom: 28 }}>
          Founded in Marseille in 1978 by Jacques Saadé, CMA CGM has grown into the world's third-largest container shipping company. With a fleet of over 650 vessels and a presence in more than 170 countries through 400+ agencies, we connect businesses to the global economy.
        </p>
        <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 16, lineHeight: 1.9, marginBottom: 40 }}>
          From ocean freight and air cargo to logistics and end-to-end supply chain solutions, CMA CGM delivers smarter, more sustainable ways to move goods across the world. Our #BetterWays commitment drives us to invest in green fuels, digital innovation, and industry-leading service.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {[
            { num: "650+", label: "Vessels" },
            { num: "170+", label: "Countries" },
            { num: "400+", label: "Agencies" },
            { num: "155K+", label: "Employees" },
          ].map(stat => (
            <div key={stat.label}>
              <p style={{ color: RED, fontSize: 36, fontWeight: 800, margin: "0 0 4px" }}>{stat.num}</p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    {
      title: "DISCOVER CMA CGM",
      links: [
        { label: "Our Vision", href: "https://www.cma-cgm.com/about/the-cma-cgm-group/strategy" },
        { label: "Sustainability & Innovation", href: "https://www.cma-cgm.com/about/csr" },
        { label: "Join Us", href: "https://www.cma-cgm.com/about/jobs" },
        { label: "News & Media", href: "https://www.cma-cgm.com/news" },
      ],
    },
    {
      title: "OUR SERVICES",
      links: [
        { label: "Shipping", href: "https://www.cma-cgm.com/shipping" },
        { label: "End-to-End Solutions", href: "https://www.cma-cgm.com/logistics" },
        { label: "Air Freight", href: "https://www.cma-cgm.com/air-freight" },
        { label: "My CMA CGM", href: "https://www.cma-cgm.com/mycma-cgm" },
        { label: "Find Your Local Offices", href: "https://www.cma-cgm.com/local-offices" },
        { label: "To Our Corporate Website", href: "https://www.cma-cgm.com/about/the-cma-cgm-group" },
        { label: "My Customer Service", href: "https://www.cma-cgm.com/mycs" },
      ],
    },
    {
      title: "CONTACT US",
      isContact: true,
    },
  ];

  return (
    <footer style={{ background: LIGHT_GRAY, padding: "60px 40px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 1fr 280px", gap: 48, marginBottom: 48 }}>
          <div>
            <img src="https://www.cma-cgm.com/Images-pxp/v3-1/logo/CMACGM-h87.svg" alt="CMA CGM" style={{ height: 56, marginBottom: 20 }} />
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <p style={{ color: BLUE, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 20 }}>{col.title}</p>
              {col.isContact ? (
                <div>
                  <a href="mailto:officialcmashipping@gmail.com" style={{ display: "flex", alignItems: "center", gap: 10, color: "#4B5563", fontSize: 14, textDecoration: "none", marginBottom: 14, transition: "color 0.2s" }}
                    onMouseOver={e => e.currentTarget.style.color = RED}
                    onMouseOut={e => e.currentTarget.style.color = "#4B5563"}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
                    officialcmashipping@gmail.com
                  </a>
                  <a href="https://wa.me/5214426759318" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 10, color: "#4B5563", fontSize: 14, textDecoration: "none", marginBottom: 24, transition: "color 0.2s" }}
                    onMouseOver={e => e.currentTarget.style.color = "#16a34a"}
                    onMouseOut={e => e.currentTarget.style.color = "#4B5563"}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.72 16z"/></svg>
                    WhatsApp: +52 1 442 675 9318
                  </a>
                  <p style={{ color: BLUE, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 14 }}>FOLLOW US</p>
                  <div style={{ display: "flex", gap: 10 }}>
                    {[
                      { icon: "f", href: "https://www.facebook.com/CMACGM", bg: BLUE },
                      { icon: "in", href: "https://www.linkedin.com/company/cma-cgm", bg: "#0077B5" },
                      { icon: "𝕏", href: "https://twitter.com/CMACGM", bg: "#000" },
                      { icon: "📷", href: "https://www.instagram.com/cmacgm_group", bg: "#E1306C" },
                    ].map(s => (
                      <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer"
                        style={{ width: 36, height: 36, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 13, fontWeight: 700, textDecoration: "none", borderRadius: 4 }}
                      >{s.icon}</a>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {col.links.map(l => (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                      style={{ color: "#4B5563", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                      onMouseOver={e => e.target.style.color = RED}
                      onMouseOut={e => e.target.style.color = "#4B5563"}
                    >{l.label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #ddd", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: MID_GRAY, fontSize: 12, margin: 0 }}>© 2026 CMA CGM Group — All rights reserved. This is a demonstration website.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Legal Notice", "Privacy Policy", "Cookie Settings"].map(l => (
              <a key={l} href="https://www.cma-cgm.com" target="_blank" rel="noopener noreferrer" style={{ color: MID_GRAY, fontSize: 12, textDecoration: "none" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [trackInput, setTrackInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const resultRef = useRef(null);

  const handleTrack = () => {
    setError("");
    if (!trackInput.trim()) { setError("Please enter a tracking number."); return; }
    setLoading(true);
    setTimeout(() => {
      const found = TRACKING_DATA[trackInput.trim().toUpperCase()];
      setLoading(false);
      if (found) {
        setResult(found);
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
      } else {
        setError(`No shipment found for "${trackInput}". Try: CMA-789-COL`);
      }
    }, 2200);
  };

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", minHeight: "100vh", background: "white" }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { margin: 0; }
        a:focus-visible { outline: 2px solid ${RED}; outline-offset: 2px; }
      `}</style>
      <Header />
      <main>
        <HeroSection trackInput={trackInput} setTrackInput={setTrackInput} onTrack={handleTrack} loading={loading} />
        {error && (
          <div style={{ background: "#fef2f2", borderLeft: `4px solid ${RED}`, padding: "16px 40px", color: "#991b1b", fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}
        <div ref={resultRef}>
          {result && <TrackingResult data={result} onClose={() => { setResult(null); setTrackInput(""); }} />}
        </div>
        <ServicesSection />
        <NewsSection />
        <DigitalSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}