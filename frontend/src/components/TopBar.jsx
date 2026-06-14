import { useAuth } from "../context/AuthContext";

export default function TopBar({ title, showSearch }) {
  const { user } = useAuth();
  const initials = (user?.email || user?.phone || "U")[0].toUpperCase();

  return (
    <div style={{
      background: "linear-gradient(135deg, #ffe4e1 0%, #fff9e6 50%, #e8f4ff 100%)",
      padding: "14px 24px", display: "flex", alignItems: "center",
      justifyContent: "space-between", borderBottom: "1px solid #eee", flexShrink: 0,
    }}>
      <span style={{ fontSize: 13, color: "#777" }}>
        {title === "Home" ? "🏠 Home" : `🛍️ ${title}`}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {showSearch && (
          <div style={{ background: "#f0f0f0", borderRadius: 20, padding: "6px 14px", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 12, color: "#888" }}>🔍</span>
            <span style={{ fontSize: 13, color: "#bbb" }}>Search Services, Products</span>
          </div>
        )}
        <div style={{
          width: 34, height: 34, borderRadius: "50%", background: "#c7d2fe",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, color: "#1a2356", fontSize: 14,
        }}>{initials}</div>
        <span style={{ color: "#888", fontSize: 12 }}>▾</span>
      </div>
    </div>
  );
}
