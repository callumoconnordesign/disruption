import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const T = {
  bg0: "#04050A",
  bg1: "#0A0C14",
  bg2: "#111520",
  bg3: "#181D2E",
  border: "#1E2436",
  borderLight: "#252D44",
  textPrimary: "#F0F2F8",
  textSecondary: "#8892AA",
  textMuted: "#525C78",
  blue: "#3D7EFF",
  blueLight: "#6FA3FF",
  blueDim: "#1A2D55",
  green: "#00C896",
  greenLight: "#33DBA8",
  greenDim: "#003D2E",
  amber: "#FFB020",
  amberDim: "#3D2A00",
  red: "#FF4D4D",
  redDim: "#3D1010",
  shield: "#3D7EFF",
};

// ─── Utilities ────────────────────────────────────────────────────────────────
const useAnimIn = (delay = 0) => {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), delay); return () => clearTimeout(t); }, [delay]);
  return vis;
};

const AnimIn = ({ children, delay = 0, style = {} }) => {
  const vis = useAnimIn(delay);
  return (
    <div style={{
      opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(16px)",
      transition: "opacity 0.4s ease, transform 0.4s ease", ...style
    }}>{children}</div>
  );
};

// ─── Shared Components ────────────────────────────────────────────────────────
const Screen = ({ children, style = {} }) => (
  <div style={{
    height: "100%", overflowY: "auto", overflowX: "hidden",
    background: T.bg0, position: "relative", ...style
  }}>{children}</div>
);

const TopBar = ({ onBack, title, right }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 20px 12px", position: "sticky", top: 0,
    background: `${T.bg0}EE`, backdropFilter: "blur(12px)",
    borderBottom: `1px solid ${T.border}`, zIndex: 10
  }}>
    {onBack
      ? <button onClick={onBack} style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 10, width: 36, height: 36, color: T.textSecondary, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
      : <div style={{ width: 36 }} />}
    <span style={{ color: T.textPrimary, fontWeight: 700, fontSize: 15, letterSpacing: "-0.01em" }}>{title}</span>
    {right || <div style={{ width: 36 }} />}
  </div>
);

const Pill = ({ children, color = T.blue, bg }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    background: bg || `${color}22`, color, border: `1px solid ${color}44`,
    padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: "0.04em"
  }}>{children}</span>
);

const Btn = ({ children, onClick, variant = "primary", style = {}, disabled }) => {
  const [pressed, setPressed] = useState(false);
  const styles = {
    primary: { background: T.blue, color: "#fff", border: "none" },
    secondary: { background: T.bg2, color: T.textPrimary, border: `1px solid ${T.borderLight}` },
    ghost: { background: "transparent", color: T.textSecondary, border: "none" },
    green: { background: T.green, color: "#001A12", border: "none" },
    danger: { background: T.red, color: "#fff", border: "none" },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        ...styles[variant],
        borderRadius: 14, padding: "14px 20px", fontWeight: 700, fontSize: 15,
        cursor: "pointer", width: "100%", letterSpacing: "-0.01em",
        transform: pressed ? "scale(0.97)" : "scale(1)",
        transition: "transform 0.1s, opacity 0.1s",
        opacity: disabled ? 0.4 : 1, ...style
      }}>{children}</button>
  );
};

const Divider = () => <div style={{ height: 1, background: T.border, margin: "4px 0" }} />;

const TrainRoute = ({ from = "London St Pancras", to = "Manchester Piccadilly", time = "07:43", size = "md" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{ flex: 1 }}>
      <div style={{ color: T.textPrimary, fontWeight: 800, fontSize: size === "lg" ? 18 : 14, letterSpacing: "-0.02em" }}>{from}</div>
      <div style={{ color: T.textMuted, fontSize: 11, marginTop: 1 }}>→ {to}</div>
    </div>
    <div style={{ textAlign: "right" }}>
      <div style={{ color: T.blue, fontWeight: 800, fontSize: size === "lg" ? 20 : 16, fontVariantNumeric: "tabular-nums" }}>{time}</div>
      <div style={{ color: T.textMuted, fontSize: 11 }}>Tomorrow</div>
    </div>
  </div>
);

// ─── SCREEN 1: Search ─────────────────────────────────────────────────────────
const SearchScreen = ({ go }) => {
  const [from, setFrom] = useState("London St Pancras");
  const [to, setTo] = useState("Manchester Piccadilly");
  return (
    <Screen>
      <div style={{ padding: "20px 20px 0" }}>
        <AnimIn delay={0}>
          <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Trainline</div>
          <h1 style={{ color: T.textPrimary, fontSize: 26, fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 24px", lineHeight: 1.1 }}>Where are<br/>you going?</h1>
        </AnimIn>

        <AnimIn delay={100}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
            {[{ label: "From", val: from, set: setFrom }, { label: "To", val: to, set: setTo }].map((f, i) => (
              <div key={i}>
                {i > 0 && <Divider />}
                <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: i === 0 ? T.blue : T.green, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>{f.label}</div>
                    <div style={{ color: T.textPrimary, fontSize: 15, fontWeight: 600 }}>{f.val}</div>
                  </div>
                  <span style={{ color: T.textMuted, fontSize: 12 }}>✕</span>
                </div>
              </div>
            ))}
          </div>
        </AnimIn>

        <AnimIn delay={200}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[
              { label: "Date", val: "Tomorrow" },
              { label: "Passengers", val: "1 Adult" },
            ].map((f, i) => (
              <div key={i} style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>{f.label}</div>
                <div style={{ color: T.textPrimary, fontSize: 14, fontWeight: 600 }}>{f.val}</div>
              </div>
            ))}
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <Btn onClick={() => go("results")}>Search trains</Btn>
        </AnimIn>

        <AnimIn delay={400}>
          <div style={{ marginTop: 24 }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Recent journeys</div>
            {[
              { from: "London St Pancras", to: "Manchester Piccadilly", date: "Mon 14 Jul" },
              { from: "Birmingham New St", to: "London Euston", date: "Fri 11 Jul" },
            ].map((j, i) => (
              <div key={i} onClick={() => go("results")} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${T.border}`, cursor: "pointer" }}>
                <div style={{ width: 36, height: 36, background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🕐</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: T.textPrimary, fontSize: 13, fontWeight: 600 }}>{j.from} → {j.to}</div>
                  <div style={{ color: T.textMuted, fontSize: 11 }}>{j.date}</div>
                </div>
                <span style={{ color: T.textMuted }}>›</span>
              </div>
            ))}
          </div>
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 2: Results ────────────────────────────────────────────────────────
const ResultsScreen = ({ go, back }) => {
  const trains = [
    { time: "07:43", arrive: "10:02", dur: "2h 19m", price: "£28.50", operator: "Avanti West Coast", stops: "Direct", tag: "Fastest" },
    { time: "08:15", arrive: "10:44", dur: "2h 29m", price: "£23.00", operator: "Avanti West Coast", stops: "Direct", tag: "Cheapest" },
    { time: "09:05", arrive: "11:51", dur: "2h 46m", price: "£19.50", operator: "TransPennine Exp.", stops: "1 change", tag: null },
  ];
  return (
    <Screen>
      <TopBar onBack={back} title="Select a train" />
      <div style={{ padding: "16px 20px 0" }}>
        <AnimIn delay={0}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 16px", marginBottom: 16 }}>
            <TrainRoute />
          </div>
        </AnimIn>

        {trains.map((t, i) => (
          <AnimIn key={i} delay={i * 80}>
            <div
              onClick={() => go("interstitial")}
              style={{
                background: T.bg2, border: `1px solid ${i === 0 ? T.blue + "66" : T.border}`,
                borderRadius: 16, padding: "16px", marginBottom: 10, cursor: "pointer",
                position: "relative", overflow: "hidden"
              }}>
              {t.tag && (
                <div style={{ position: "absolute", top: 0, right: 0 }}>
                  <div style={{ background: t.tag === "Fastest" ? T.blue : T.green, color: t.tag === "Fastest" ? "#fff" : "#001A12", fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: "0 16px 0 8px", letterSpacing: "0.04em" }}>{t.tag}</div>
                </div>
              )}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ color: T.textPrimary, fontWeight: 900, fontSize: 22, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{t.time}</span>
                    <span style={{ color: T.textMuted, fontSize: 12 }}>→</span>
                    <span style={{ color: T.textPrimary, fontWeight: 900, fontSize: 22, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{t.arrive}</span>
                  </div>
                  <div style={{ color: T.textMuted, fontSize: 11, marginTop: 3 }}>{t.dur} · {t.stops} · {t.operator}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: T.textPrimary, fontWeight: 900, fontSize: 20, letterSpacing: "-0.02em" }}>{t.price}</div>
                  <div style={{ color: T.textMuted, fontSize: 10 }}>Advance</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Pill color={T.textMuted}>🚂 {t.operator}</Pill>
                {t.stops === "Direct" && <Pill color={T.green}>Direct</Pill>}
              </div>
            </div>
          </AnimIn>
        ))}
      </div>
    </Screen>
  );
};

// ─── SCREEN 3: Interstitial ───────────────────────────────────────────────────
const InterstitialScreen = ({ go, back }) => {
  const [adding, setAdding] = useState(false);
  const handleAdd = () => {
    setAdding(true);
    setTimeout(() => go("checkout", { protected: true }), 600);
  };
  return (
    <Screen style={{ background: T.bg0 }}>
      {/* Hero gradient */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 320,
        background: `radial-gradient(ellipse at 50% -20%, ${T.blue}33 0%, transparent 70%)`,
        pointerEvents: "none"
      }} />

      <div style={{ padding: "56px 24px 32px", position: "relative" }}>
        <AnimIn delay={0}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <div style={{
              width: 80, height: 80,
              background: `radial-gradient(circle, ${T.blue}33, ${T.bg2})`,
              border: `2px solid ${T.blue}66`, borderRadius: 24,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36,
              boxShadow: `0 0 40px ${T.blue}44`
            }}>🛡️</div>
          </div>
        </AnimIn>

        <AnimIn delay={100}>
          <h2 style={{ color: T.textPrimary, fontSize: 26, fontWeight: 900, letterSpacing: "-0.03em", textAlign: "center", margin: "0 0 10px", lineHeight: 1.15 }}>
            Travel with a<br/>safety net
          </h2>
          <p style={{ color: T.textSecondary, fontSize: 14, textAlign: "center", lineHeight: 1.6, margin: "0 0 28px" }}>
            If your train is delayed <strong style={{ color: T.textPrimary }}>15+ minutes</strong> or cancelled, we'll automatically pay you. No forms. No faff.
          </p>
        </AnimIn>

        <AnimIn delay={200}>
          <div style={{ background: T.bg2, border: `1px solid ${T.borderLight}`, borderRadius: 18, padding: "20px", marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ color: T.textSecondary, fontSize: 13 }}>Your journey</span>
              <Pill color={T.blue}>Advance fare</Pill>
            </div>
            <TrainRoute from="London St Pancras" to="Manchester Piccadilly" time="07:43" size="md" />
            <div style={{ height: 1, background: T.border, margin: "16px 0" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { icon: "⏱", label: "15+ min delay", val: "Covered" },
                { icon: "❌", label: "Cancellation", val: "Covered" },
                { icon: "💷", label: "Auto payout", val: "£12.00" },
              ].map((item, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{item.icon}</div>
                  <div style={{ color: T.textMuted, fontSize: 10, marginBottom: 2 }}>{item.label}</div>
                  <div style={{ color: T.textPrimary, fontWeight: 700, fontSize: 12 }}>{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <div style={{ background: T.blueDim, border: `1px solid ${T.blue}44`, borderRadius: 12, padding: "12px 16px", marginBottom: 24, display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>💡</span>
            <p style={{ color: T.blueLight, fontSize: 12, margin: 0, lineHeight: 1.5 }}>
              Delay Repay is still claimable separately if your delay qualifies. Disruption Protection pays out <em>automatically</em> — no claim needed.
            </p>
          </div>
        </AnimIn>

        <AnimIn delay={400}>
          <Btn onClick={handleAdd} style={{ background: adding ? T.green : T.blue, transition: "background 0.3s" }}>
            {adding ? "✓  Added to booking" : "Add Disruption Protection — £1.49"}
          </Btn>
          <Btn onClick={() => go("checkout", { protected: false })} variant="ghost" style={{ marginTop: 8, color: T.textMuted, fontSize: 13 }}>
            No thanks, continue without
          </Btn>
        </AnimIn>

        <AnimIn delay={500}>
          <p style={{ color: T.textMuted, fontSize: 10, textAlign: "center", lineHeight: 1.5, marginTop: 16 }}>
            Parametric protection. Payout triggered automatically by disruption data, not customer action. Terms apply.
          </p>
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 4: Checkout ───────────────────────────────────────────────────────
const CheckoutScreen = ({ go, back, state }) => {
  const [dpOn, setDpOn] = useState(state?.protected !== false);
  return (
    <Screen>
      <TopBar onBack={back} title="Checkout" />
      <div style={{ padding: "16px 20px 100px" }}>
        <AnimIn delay={0}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 16, padding: "16px", marginBottom: 16 }}>
            <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Your Journey</div>
            <TrainRoute size="md" />
            <div style={{ marginTop: 12, display: "flex", gap: 6 }}>
              <Pill color={T.green}>Advance</Pill>
              <Pill color={T.textMuted}>1 Adult</Pill>
              <Pill color={T.textMuted}>Standard class</Pill>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={100}>
          <div style={{ background: T.bg2, border: `1px solid ${dpOn ? T.blue + "66" : T.border}`, borderRadius: 16, padding: "16px", marginBottom: 16, transition: "border-color 0.3s" }}>
            <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Add-ons</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, background: dpOn ? `${T.blue}22` : T.bg3, border: `1px solid ${dpOn ? T.blue + "44" : T.border}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, transition: "all 0.3s", flexShrink: 0 }}>🛡️</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: T.textPrimary, fontWeight: 700, fontSize: 14 }}>Disruption Protection</span>
                  <span style={{ color: T.textPrimary, fontWeight: 700, fontSize: 14 }}>£1.49</span>
                </div>
                <div style={{ color: T.textMuted, fontSize: 12, marginTop: 2 }}>Auto-payout if delayed 15+ mins or cancelled</div>
              </div>
            </div>
            <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: dpOn ? T.blue : T.textMuted, fontSize: 12, fontWeight: 600 }}>{dpOn ? "✓ Protection active" : "Not included"}</span>
              <button onClick={() => setDpOn(!dpOn)} style={{
                width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
                background: dpOn ? T.blue : T.bg3, position: "relative", transition: "background 0.2s", flexShrink: 0
              }}>
                <div style={{ width: 18, height: 18, borderRadius: 9, background: "#fff", position: "absolute", top: 3, left: dpOn ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.4)" }} />
              </button>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={200}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 16, padding: "16px", marginBottom: 16 }}>
            <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Payment summary</div>
            {[
              { label: "Advance ticket", val: "£28.50" },
              ...(dpOn ? [{ label: "Disruption Protection", val: "£1.49", accent: true }] : []),
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0" }}>
                <span style={{ color: row.accent ? T.blue : T.textSecondary, fontSize: 13 }}>{row.label}</span>
                <span style={{ color: row.accent ? T.blue : T.textPrimary, fontWeight: 600, fontSize: 13 }}>{row.val}</span>
              </div>
            ))}
            <div style={{ height: 1, background: T.border, margin: "10px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: T.textPrimary, fontWeight: 700, fontSize: 15 }}>Total</span>
              <span style={{ color: T.textPrimary, fontWeight: 900, fontSize: 18 }}>{dpOn ? "£30.00" : "£28.50"}</span>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 16, padding: "16px", marginBottom: 24 }}>
            <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Pay with</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 28, background: "#1A1F6E", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 24, height: 16, background: "linear-gradient(135deg, #EB001B 50%, #F79E1B 50%)", borderRadius: 3 }} />
              </div>
              <div>
                <div style={{ color: T.textPrimary, fontSize: 13, fontWeight: 600 }}>Mastercard •••• 4821</div>
                <div style={{ color: T.textMuted, fontSize: 11 }}>Expires 09/27</div>
              </div>
              <span style={{ marginLeft: "auto", color: T.textMuted, fontSize: 12 }}>›</span>
            </div>
          </div>
        </AnimIn>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 20px", background: `${T.bg0}EE`, backdropFilter: "blur(12px)", borderTop: `1px solid ${T.border}` }}>
        <Btn onClick={() => go("confirmation", { protected: dpOn })}>
          {`Confirm & pay ${dpOn ? "£30.00" : "£28.50"}`}
        </Btn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 5: Booking Confirmation ──────────────────────────────────────────
const ConfirmationScreen = ({ go, state }) => {
  const [shown, setShown] = useState(false);
  useEffect(() => { setTimeout(() => setShown(true), 300); }, []);
  const dp = state?.protected !== false;
  return (
    <Screen>
      <div style={{ padding: "40px 24px 32px" }}>
        <AnimIn delay={200}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: `radial-gradient(circle, ${T.green}44, ${T.greenDim})`,
              border: `2px solid ${T.green}88`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 32, boxShadow: `0 0 32px ${T.green}44`
            }}>✓</div>
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <h2 style={{ color: T.textPrimary, fontSize: 24, fontWeight: 900, textAlign: "center", letterSpacing: "-0.03em", margin: "0 0 8px" }}>Booking confirmed</h2>
          <p style={{ color: T.textSecondary, fontSize: 13, textAlign: "center", margin: "0 0 28px" }}>Reference: <strong style={{ color: T.textPrimary, fontFamily: "monospace" }}>TL-28X4F7</strong></p>
        </AnimIn>

        <AnimIn delay={400}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 18, padding: "20px", marginBottom: 16 }}>
            <TrainRoute size="lg" />
            <div style={{ height: 1, background: T.border, margin: "16px 0" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Ticket type", val: "Advance Single" },
                { label: "Class", val: "Standard" },
                { label: "Seat", val: "Coach C, 34A" },
                { label: "Railcard", val: "None" },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>{item.label}</div>
                  <div style={{ color: T.textPrimary, fontSize: 13, fontWeight: 600 }}>{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimIn>

        {dp && (
          <AnimIn delay={500}>
            <div style={{
              background: `linear-gradient(135deg, ${T.blueDim} 0%, ${T.bg2} 100%)`,
              border: `1px solid ${T.blue}55`, borderRadius: 18, padding: "18px 20px", marginBottom: 16
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 24 }}>🛡️</span>
                <div>
                  <div style={{ color: T.textPrimary, fontWeight: 800, fontSize: 14 }}>You're covered</div>
                  <Pill color={T.blue} style={{ marginTop: 3 }}>Disruption Protection active</Pill>
                </div>
              </div>
              <p style={{ color: T.blueLight, fontSize: 12, margin: 0, lineHeight: 1.6 }}>
                If your train is delayed <strong>15+ minutes</strong> or cancelled, we'll automatically pay you <strong>£12.00</strong>. No action needed — we're watching your train in real time.
              </p>
              <div style={{ height: 1, background: `${T.blue}33`, margin: "12px 0" }} />
              <p style={{ color: T.textMuted, fontSize: 11, margin: 0 }}>
                💡 Delay Repay is still claimable separately if eligible.
              </p>
            </div>
          </AnimIn>
        )}

        <AnimIn delay={600}>
          <Btn onClick={() => go("home")} variant="secondary" style={{ marginBottom: 10 }}>View my tickets</Btn>
          <Btn onClick={() => go("home")} variant="ghost" style={{ color: T.textMuted, fontSize: 13 }}>Back to home</Btn>
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 6: Home / Upcoming Trips ─────────────────────────────────────────
const HomeScreen = ({ go }) => {
  return (
    <Screen>
      <div style={{ padding: "24px 20px 0" }}>
        <AnimIn delay={0}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
            <div>
              <div style={{ color: T.textMuted, fontSize: 12 }}>Good morning</div>
              <div style={{ color: T.textPrimary, fontSize: 22, fontWeight: 900, letterSpacing: "-0.02em" }}>Alex 👋</div>
            </div>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${T.blue}, ${T.green})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>AJ</div>
          </div>
        </AnimIn>

        <AnimIn delay={100}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Upcoming trip</div>
            <div
              onClick={() => go("live")}
              style={{
                background: `linear-gradient(135deg, ${T.bg2} 0%, ${T.bg3} 100%)`,
                border: `1px solid ${T.blue}44`, borderRadius: 20, padding: "20px", cursor: "pointer",
                position: "relative", overflow: "hidden"
              }}>
              <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "40%", background: `radial-gradient(ellipse at right, ${T.blue}11, transparent)`, pointerEvents: "none" }} />
              <div style={{ marginBottom: 14 }}>
                <Pill color={T.blue}>Tomorrow · 07:43</Pill>
              </div>
              <div style={{ marginBottom: 14 }}>
                <div style={{ color: T.textPrimary, fontWeight: 900, fontSize: 18, letterSpacing: "-0.02em" }}>London St Pancras</div>
                <div style={{ color: T.textMuted, fontSize: 12, margin: "4px 0" }}>↓ Direct · 2h 19m</div>
                <div style={{ color: T.textPrimary, fontWeight: 900, fontSize: 18, letterSpacing: "-0.02em" }}>Manchester Piccadilly</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, background: `${T.blue}22`, border: `1px solid ${T.blue}44`, borderRadius: 8, padding: "6px 10px" }}>
                  <span style={{ fontSize: 13 }}>🛡️</span>
                  <span style={{ color: T.blue, fontSize: 11, fontWeight: 700 }}>Protected</span>
                </div>
                <span style={{ color: T.textMuted, fontSize: 12 }}>Coach C · Seat 34A</span>
              </div>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={200}>
          <Btn onClick={() => go("search")} variant="secondary" style={{ marginBottom: 24 }}>+ Book another train</Btn>
        </AnimIn>

        <AnimIn delay={300}>
          <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Journey history</div>
          {[
            { route: "Birmingham → London Euston", date: "Fri 11 Jul", status: "On time", statusColor: T.green, protected: false },
            { route: "London → Leeds", date: "Mon 7 Jul", status: "Paid out £12", statusColor: T.green, protected: true, payout: true },
          ].map((j, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${T.border}`, cursor: "pointer" }}>
              <div style={{ width: 36, height: 36, background: j.payout ? T.greenDim : T.bg2, border: `1px solid ${j.payout ? T.green + "44" : T.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{j.payout ? "💚" : "🚂"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: T.textPrimary, fontSize: 13, fontWeight: 600 }}>{j.route}</div>
                <div style={{ color: T.textMuted, fontSize: 11 }}>{j.date}</div>
              </div>
              <Pill color={j.statusColor}>{j.status}</Pill>
            </div>
          ))}
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 7: Live Journey (no disruption) ───────────────────────────────────
const LiveScreen = ({ go, back }) => {
  const [simulating, setSimulating] = useState(false);
  const [progress, setProgress] = useState(35);
  useEffect(() => {
    const interval = setInterval(() => setProgress(p => Math.min(p + 0.5, 100)), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Screen>
      <TopBar onBack={back} title="Live journey" right={
        <div style={{ background: T.greenDim, border: `1px solid ${T.green}44`, borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.green, animation: "pulse 1.5s infinite" }} />
          <span style={{ color: T.green, fontSize: 10, fontWeight: 700 }}>LIVE</span>
        </div>
      } />
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>

      <div style={{ padding: "20px" }}>
        <AnimIn delay={0}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 18, padding: "20px", marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Departed</div>
                <div style={{ color: T.textPrimary, fontWeight: 900, fontSize: 22, fontVariantNumeric: "tabular-nums" }}>07:43</div>
                <div style={{ color: T.textMuted, fontSize: 11 }}>London St Pancras</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: T.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Arrives</div>
                <div style={{ color: T.textPrimary, fontWeight: 900, fontSize: 22, fontVariantNumeric: "tabular-nums" }}>10:02</div>
                <div style={{ color: T.textMuted, fontSize: 11 }}>Manchester Piccadilly</div>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ background: T.bg3, borderRadius: 8, height: 6, overflow: "hidden", marginBottom: 8 }}>
              <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${T.blue}, ${T.green})`, borderRadius: 8, transition: "width 0.5s ease" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: T.textMuted, fontSize: 10 }}>En route</span>
              <span style={{ color: T.green, fontSize: 10, fontWeight: 600 }}>On time ✓</span>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={100}>
          <div style={{ background: `linear-gradient(135deg, ${T.blueDim}, ${T.bg2})`, border: `1px solid ${T.blue}44`, borderRadius: 18, padding: "18px 20px", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 22 }}>🛡️</span>
              <div>
                <div style={{ color: T.textPrimary, fontWeight: 700, fontSize: 14 }}>Disruption Protection active</div>
                <div style={{ color: T.textMuted, fontSize: 11 }}>We're watching your train</div>
              </div>
            </div>
            <p style={{ color: T.blueLight, fontSize: 12, margin: 0, lineHeight: 1.5 }}>
              Threshold: <strong>15+ min delay or cancellation</strong>. Payout: <strong>£12.00</strong>. Automatic — no action needed.
            </p>
          </div>
        </AnimIn>

        <AnimIn delay={200}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 18, padding: "16px", marginBottom: 16 }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Upcoming stops</div>
            {[
              { station: "Leicester", time: "08:47", status: "On time" },
              { station: "Derby", time: "09:12", status: "On time" },
              { station: "Manchester Piccadilly", time: "10:02", status: "On time", final: true },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 2 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.final ? T.green : T.borderLight, flexShrink: 0 }} />
                <span style={{ color: s.final ? T.textPrimary : T.textSecondary, flex: 1, fontSize: 13, fontWeight: s.final ? 700 : 400 }}>{s.station}</span>
                <span style={{ color: T.textPrimary, fontSize: 13, fontVariantNumeric: "tabular-nums" }}>{s.time}</span>
                <Pill color={T.green}>{s.status}</Pill>
              </div>
            ))}
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <div style={{ padding: "4px 0 8px" }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Simulate disruption</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Btn onClick={() => go("notification-delay")} variant="secondary" style={{ fontSize: 13 }}>⏱  Delay 23 mins</Btn>
              <Btn onClick={() => go("notification-cancel")} variant="secondary" style={{ fontSize: 13 }}>❌  Cancellation</Btn>
            </div>
          </div>
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 8a: Push Notification (Delay) ────────────────────────────────────
const NotificationDelayScreen = ({ go, back }) => {
  const [dismissed, setDismissed] = useState(false);
  return (
    <Screen style={{ background: "#000" }}>
      {/* Phone blur background */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1a0a0a 0%, #000 100%)", opacity: 0.95 }} />

      <div style={{ position: "relative", padding: "60px 20px 32px" }}>
        <AnimIn delay={0}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ color: "#fff", fontSize: 48, fontVariantNumeric: "tabular-nums", fontWeight: 900, letterSpacing: "-0.04em" }}>09:17</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Tuesday, 15 July</div>
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <div style={{
            background: "rgba(255,255,255,0.12)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20,
            padding: "16px 18px", marginBottom: 16
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: T.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🛡️</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Trainline</span>
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>now</span>
                </div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>
                  Your train is delayed — we've got you
                </div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, lineHeight: 1.5 }}>
                  The 07:43 London → Manchester is delayed <strong style={{ color: "#fff" }}>23 minutes</strong>. <strong style={{ color: T.greenLight }}>£12.00 is on its way to you automatically.</strong>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <button onClick={() => go("payout-confirm", { type: "delay", mins: 23 })} style={{ flex: 1, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "8px", color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                View payout
              </button>
              <button onClick={() => setDismissed(true)} style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px", color: "rgba(255,255,255,0.6)", fontSize: 12, cursor: "pointer" }}>
                Dismiss
              </button>
            </div>
          </div>
        </AnimIn>

        {dismissed && (
          <AnimIn delay={0}>
            <div style={{ textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 8, lineHeight: 1.6 }}>
              Dismissed — payout is still processing automatically.<br />
              <button onClick={() => go("payout-confirm", { type: "delay", mins: 23 })} style={{ color: T.blueLight, background: "none", border: "none", cursor: "pointer", fontSize: 12, textDecoration: "underline", marginTop: 8 }}>
                Open Trainline to view
              </button>
            </div>
          </AnimIn>
        )}

        <div style={{ position: "absolute", bottom: 32, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <button onClick={() => go("payout-confirm", { type: "delay", mins: 23 })} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: "10px 24px", color: "rgba(255,255,255,0.6)", fontSize: 12, cursor: "pointer" }}>
            Swipe to unlock · Open app
          </button>
        </div>
      </div>
    </Screen>
  );
};

// ─── SCREEN 8b: Push Notification (Cancel) ───────────────────────────────────
const NotificationCancelScreen = ({ go, back }) => (
  <Screen style={{ background: "#000" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1a0808 0%, #000 100%)", opacity: 0.95 }} />
    <div style={{ position: "relative", padding: "60px 20px 32px" }}>
      <AnimIn delay={0}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ color: "#fff", fontSize: 48, fontWeight: 900, letterSpacing: "-0.04em" }}>09:17</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Tuesday, 15 July</div>
        </div>
      </AnimIn>
      <AnimIn delay={300}>
        <div style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: "16px 18px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: T.red, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🛡️</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Trainline</span>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>now</span>
              </div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>Your train has been cancelled</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, lineHeight: 1.5 }}>
                The 07:43 London → Manchester has been cancelled. <strong style={{ color: T.greenLight }}>£12.00 is being paid to you now.</strong> No action needed.
              </div>
            </div>
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button onClick={() => go("payout-confirm", { type: "cancel" })} style={{ flex: 1, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "8px", color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>View payout + alternatives</button>
          </div>
        </div>
      </AnimIn>
    </div>
  </Screen>
);

// ─── SCREEN 9: Payout Confirmation ───────────────────────────────────────────
const PayoutConfirmScreen = ({ go, back, state }) => {
  const [payoutAnim, setPayoutAnim] = useState(false);
  useEffect(() => { setTimeout(() => setPayoutAnim(true), 400); }, []);
  const isDelay = state?.type === "delay";

  return (
    <Screen>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 300, background: `radial-gradient(ellipse at 50% 0%, ${T.green}22 0%, transparent 70%)`, pointerEvents: "none" }} />
      <TopBar onBack={back} title="Payout confirmed" />

      <div style={{ padding: "24px 24px 40px", position: "relative" }}>
        <AnimIn delay={200}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: `radial-gradient(circle, ${T.green}44, ${T.greenDim})`,
              border: `2px solid ${T.green}88`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 36, boxShadow: `0 0 40px ${T.green}44`
            }}>💚</div>
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <h2 style={{ color: T.textPrimary, fontSize: 22, fontWeight: 900, textAlign: "center", letterSpacing: "-0.03em", margin: "0 0 6px" }}>
            We triggered your payout
          </h2>
          <p style={{ color: T.textSecondary, fontSize: 13, textAlign: "center", margin: "0 0 28px", lineHeight: 1.5 }}>
            {isDelay ? `Your 07:43 was delayed ${state?.mins || 23} minutes — above your 15 min threshold.` : "Your 07:43 was cancelled — your protection triggered immediately."}
          </p>
        </AnimIn>

        <AnimIn delay={400}>
          <div style={{
            background: `linear-gradient(135deg, ${T.greenDim} 0%, ${T.bg2} 100%)`,
            border: `1px solid ${T.green}55`, borderRadius: 20, padding: "24px", marginBottom: 16,
            textAlign: "center"
          }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Payout amount</div>
            <div style={{
              color: T.green, fontSize: 52, fontWeight: 900, letterSpacing: "-0.04em",
              fontVariantNumeric: "tabular-nums",
              opacity: payoutAnim ? 1 : 0, transform: payoutAnim ? "scale(1)" : "scale(0.8)",
              transition: "opacity 0.4s, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)"
            }}>£12.00</div>
            <div style={{ color: T.textMuted, fontSize: 13, marginTop: 4 }}>Paid to Mastercard •••• 4821</div>
            <div style={{ marginTop: 8 }}>
              <Pill color={T.green}>Arriving in 1–3 business days</Pill>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={500}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 18, padding: "16px 18px", marginBottom: 16 }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Disruption summary</div>
            {[
              { label: "Train", val: "07:43 London → Manchester" },
              { label: "Disruption", val: isDelay ? `${state?.mins || 23} minute delay` : "Cancellation" },
              { label: "Threshold", val: "15+ min delay / cancellation" },
              { label: "Trigger time", val: "09:17" },
              { label: "Payout ref", val: "DP-8X2F94" },
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < 4 ? `1px solid ${T.border}` : "none" }}>
                <span style={{ color: T.textMuted, fontSize: 12 }}>{row.label}</span>
                <span style={{ color: T.textPrimary, fontSize: 12, fontWeight: 600 }}>{row.val}</span>
              </div>
            ))}
          </div>
        </AnimIn>

        <AnimIn delay={600}>
          <div style={{ background: T.amberDim, border: `1px solid ${T.amber}44`, borderRadius: 14, padding: "14px 16px", marginBottom: 24, display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ fontSize: 14, flexShrink: 0 }}>💡</span>
            <div>
              <div style={{ color: T.amber, fontWeight: 700, fontSize: 12, marginBottom: 2 }}>Delay Repay still available</div>
              <p style={{ color: "#B8890A", fontSize: 11, margin: 0, lineHeight: 1.5 }}>
                If your delay qualifies (30+ mins for most TOCs), you can still submit a separate Delay Repay claim for a ticket refund.
              </p>
              <button onClick={() => {}} style={{ background: "none", border: "none", color: T.amber, fontSize: 11, fontWeight: 700, cursor: "pointer", padding: 0, marginTop: 6, textDecoration: "underline" }}>
                View Delay Repay →
              </button>
            </div>
          </div>
        </AnimIn>

        <AnimIn delay={700}>
          <Btn onClick={() => go("payout-delivered")} style={{ marginBottom: 10 }}>Done</Btn>
          {isDelay && <Btn onClick={() => {}} variant="secondary" style={{ fontSize: 13 }}>View alternative trains</Btn>}
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 10: Payout Delivered ─────────────────────────────────────────────
const PayoutDeliveredScreen = ({ go }) => {
  return (
    <Screen>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 260, background: `radial-gradient(ellipse at 50% -10%, ${T.green}1A 0%, transparent 65%)`, pointerEvents: "none" }} />
      <div style={{ padding: "48px 24px 40px", position: "relative" }}>
        <AnimIn delay={100}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: `radial-gradient(circle, ${T.green}33, ${T.greenDim})`,
              border: `2px solid ${T.green}66`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 30, boxShadow: `0 0 30px ${T.green}33`
            }}>💷</div>
          </div>
        </AnimIn>
        <AnimIn delay={200}>
          <h2 style={{ color: T.textPrimary, fontSize: 22, fontWeight: 900, textAlign: "center", letterSpacing: "-0.03em", margin: "0 0 8px" }}>Your £12.00 has arrived</h2>
          <p style={{ color: T.textSecondary, fontSize: 13, textAlign: "center", margin: "0 0 32px", lineHeight: 1.5 }}>Your disruption payout has been processed to your Mastercard ending 4821.</p>
        </AnimIn>
        <AnimIn delay={300}>
          <div style={{ background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 18, padding: "20px", marginBottom: 24 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, background: T.greenDim, border: `1px solid ${T.green}44`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✅</div>
              <div>
                <div style={{ color: T.textPrimary, fontWeight: 700, fontSize: 14 }}>Disruption Protection paid out</div>
                <div style={{ color: T.textMuted, fontSize: 12 }}>Ref: DP-8X2F94 · Today</div>
              </div>
              <div style={{ marginLeft: "auto", color: T.green, fontWeight: 900, fontSize: 18 }}>+£12</div>
            </div>
            <div style={{ background: T.bg3, borderRadius: 10, padding: "10px 12px" }}>
              <p style={{ color: T.textMuted, fontSize: 11, margin: 0, lineHeight: 1.5 }}>
                Your 07:43 London → Manchester was delayed 23 minutes. Payout triggered automatically at threshold crossing.
              </p>
            </div>
          </div>
        </AnimIn>
        <AnimIn delay={400}>
          <Btn onClick={() => go("feedback")} style={{ marginBottom: 10 }}>Rate your experience</Btn>
          <Btn onClick={() => go("home")} variant="ghost" style={{ color: T.textMuted, fontSize: 13 }}>Back to home</Btn>
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── SCREEN 11: Post-Journey Feedback ────────────────────────────────────────
const FeedbackScreen = ({ go }) => {
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <Screen>
        <div style={{ padding: "80px 24px", textAlign: "center" }}>
          <AnimIn delay={0}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🙏</div>
            <h2 style={{ color: T.textPrimary, fontSize: 22, fontWeight: 900, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Thanks, Alex</h2>
            <p style={{ color: T.textSecondary, fontSize: 14, lineHeight: 1.6, margin: "0 0 32px" }}>Your feedback helps us improve disruption handling for every traveller on Trainline.</p>
            <Btn onClick={() => go("home")}>Back to home</Btn>
          </AnimIn>
        </div>
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar title="How did we do?" />
      <div style={{ padding: "24px" }}>
        <AnimIn delay={0}>
          <p style={{ color: T.textSecondary, fontSize: 14, lineHeight: 1.6, margin: "0 0 28px" }}>
            Your train was delayed today. How well did Disruption Protection handle it?
          </p>
        </AnimIn>

        <AnimIn delay={100}>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 28 }}>
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} onClick={() => setRating(n)} style={{
                width: 52, height: 52, borderRadius: 14,
                background: rating >= n ? T.blue : T.bg2,
                border: `1px solid ${rating >= n ? T.blue : T.border}`,
                fontSize: 22, cursor: "pointer",
                transform: rating === n ? "scale(1.15)" : "scale(1)",
                transition: "all 0.15s"
              }}>
                {["😞", "😕", "😐", "🙂", "😊"][n - 1]}
              </button>
            ))}
          </div>
          {rating && (
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <Pill color={rating >= 4 ? T.green : rating >= 3 ? T.amber : T.red}>
                {["Very unhappy", "Unhappy", "Neutral", "Satisfied", "Very satisfied"][rating - 1]}
              </Pill>
            </div>
          )}
        </AnimIn>

        <AnimIn delay={200}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Comments (optional)</div>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="What worked well or could be improved?"
              style={{
                width: "100%", background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 12,
                color: T.textPrimary, fontSize: 14, padding: "14px 16px", resize: "none", height: 100,
                fontFamily: "inherit", outline: "none", boxSizing: "border-box"
              }} />
          </div>
        </AnimIn>

        <AnimIn delay={300}>
          <Btn onClick={() => setSubmitted(true)} disabled={!rating} style={{ marginBottom: 10 }}>
            Submit feedback
          </Btn>
          <Btn onClick={() => go("home")} variant="ghost" style={{ color: T.textMuted, fontSize: 13 }}>
            Skip
          </Btn>
        </AnimIn>
      </div>
    </Screen>
  );
};

// ─── NAVIGATOR ────────────────────────────────────────────────────────────────
const SCREENS = {
  search: SearchScreen,
  results: ResultsScreen,
  interstitial: InterstitialScreen,
  checkout: CheckoutScreen,
  confirmation: ConfirmationScreen,
  home: HomeScreen,
  live: LiveScreen,
  "notification-delay": NotificationDelayScreen,
  "notification-cancel": NotificationCancelScreen,
  "payout-confirm": PayoutConfirmScreen,
  "payout-delivered": PayoutDeliveredScreen,
  feedback: FeedbackScreen,
};

const SCREEN_ORDER = ["search","results","interstitial","checkout","confirmation","home","live","notification-delay","payout-confirm","payout-delivered","feedback"];

export default function App() {
  const [stack, setStack] = useState([{ name: "search", state: {} }]);
  const current = stack[stack.length - 1];

  const go = (name, state = {}) => setStack(s => [...s, { name, state }]);
  const back = () => setStack(s => s.length > 1 ? s.slice(0, -1) : s);

  const Comp = SCREENS[current.name] || SearchScreen;
  const idx = SCREEN_ORDER.indexOf(current.name);
  const total = SCREEN_ORDER.length;

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#000", padding: "20px 0" }}>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        {/* Phone frame */}
        <div style={{
          width: 390, height: 844, borderRadius: 50,
          background: "#111", border: "10px solid #222",
          boxShadow: "0 40px 120px rgba(0,0,0,0.8), inset 0 0 0 1px #333",
          overflow: "hidden", position: "relative", flexShrink: 0
        }}>
          {/* Notch */}
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 120, height: 34, background: "#111", borderRadius: "0 0 20px 20px", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#222", border: "1px solid #333" }} />
            <div style={{ width: 60, height: 8, borderRadius: 4, background: "#1a1a1a" }} />
          </div>

          {/* Screen content */}
          <div style={{ position: "absolute", inset: 0, paddingTop: 34, overflow: "hidden" }}>
            <Comp go={go} back={stack.length > 1 ? back : null} state={current.state} />
          </div>

          {/* Home indicator */}
          <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 120, height: 4, background: "rgba(255,255,255,0.3)", borderRadius: 2, zIndex: 100 }} />
        </div>

        {/* Flow sidebar */}
        <div style={{ width: 200, flexShrink: 0 }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 13, letterSpacing: "-0.01em", marginBottom: 4 }}>Disruption Protection</div>
          <div style={{ color: "#555", fontSize: 11, marginBottom: 20 }}>11-screen prototype</div>
          {[
            { id: "search", label: "1. Search", phase: "Booking" },
            { id: "results", label: "2. Train results", phase: "Booking" },
            { id: "interstitial", label: "3. DP offer", phase: "Booking" },
            { id: "checkout", label: "4. Checkout", phase: "Booking" },
            { id: "confirmation", label: "5. Confirmation", phase: "Post-purchase" },
            { id: "home", label: "6. Home / trips", phase: "Pre-travel" },
            { id: "live", label: "7. Live journey", phase: "Day of travel" },
            { id: "notification-delay", label: "8. Notification", phase: "Day of travel" },
            { id: "payout-confirm", label: "9. Payout screen", phase: "Payout" },
            { id: "payout-delivered", label: "10. Payout delivered", phase: "Payout" },
            { id: "feedback", label: "11. Feedback", phase: "Post-journey" },
          ].map((s) => {
            const isCurrent = current.name === s.id;
            const isVisited = stack.some(item => item.name === s.id);
            return (
              <div
                key={s.id}
                onClick={() => go(s.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "7px 10px",
                  borderRadius: 8, cursor: "pointer", marginBottom: 2,
                  background: isCurrent ? "#1a2d55" : "transparent",
                  border: `1px solid ${isCurrent ? T.blue + "66" : "transparent"}`,
                  transition: "all 0.15s"
                }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", flexShrink: 0, background: isCurrent ? T.blue : isVisited ? T.green : "#333" }} />
                <span style={{ color: isCurrent ? T.blue : isVisited ? "#aaa" : "#444", fontSize: 12, fontWeight: isCurrent ? 700 : 400 }}>{s.label}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 20, padding: "12px", background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: 10 }}>
            <div style={{ color: "#444", fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Quick jump</div>
            <button onClick={() => go("notification-delay")} style={{ width: "100%", background: "#111", border: "1px solid #222", borderRadius: 8, color: "#777", fontSize: 11, padding: "6px 8px", cursor: "pointer", marginBottom: 4, textAlign: "left" }}>⚡ Trigger delay</button>
            <button onClick={() => go("notification-cancel")} style={{ width: "100%", background: "#111", border: "1px solid #222", borderRadius: 8, color: "#777", fontSize: 11, padding: "6px 8px", cursor: "pointer", textAlign: "left" }}>❌ Trigger cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
