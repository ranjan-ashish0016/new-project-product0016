import { useEffect } from "react";

const COLORS = { success: "#16a34a", error: "#ef4444", info: "#2233a8" };
const ICONS  = { success: "✓", error: "✕", info: "ℹ" };

export default function Toast({ msg, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div style={{
      position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)",
      background: COLORS[type], color: "#fff", padding: "12px 24px", borderRadius: 10,
      display: "flex", alignItems: "center", gap: 10, zIndex: 9999,
      boxShadow: "0 4px 24px rgba(0,0,0,.2)", fontWeight: 600, fontSize: 15,
      animation: "fadeUp .25s ease", whiteSpace: "nowrap",
    }}>
      <span>{ICONS[type]}</span>
      {msg}
      <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", marginLeft: 8, fontSize: 18, lineHeight: 1 }}>×</button>
    </div>
  );
}
