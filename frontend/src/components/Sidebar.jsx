import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { path: "/", label: "Home", icon: "🏠" },
  { path: "/products", label: "Products", icon: "🛍️" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { logout } = useAuth();

  return (
    <div style={{
      width: 180, background: "#1e2538", color: "#fff",
      display: "flex", flexDirection: "column", minHeight: "100vh", flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 16px 20px", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontWeight: 800, fontSize: 20, color: "#fff" }}>Productr</span>
        <span style={{ fontSize: 20 }}>🍪</span>
      </div>

      {/* Search bar (decorative) */}
      <div style={{ padding: "0 12px 16px" }}>
        <div style={{ background: "#2d3450", borderRadius: 8, padding: "7px 10px", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ opacity: .5, fontSize: 13 }}>🔍</span>
          <span style={{ color: "#aaa", fontSize: 13 }}>Search</span>
        </div>
      </div>

      {/* Nav links */}
      {NAV.map(({ path, label, icon }) => {
        const active = pathname === path;
        return (
          <div key={path} onClick={() => navigate(path)} style={{
            padding: "10px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10,
            background: active ? "#2d3450" : "transparent",
            borderLeft: active ? "3px solid #2233a8" : "3px solid transparent",
            color: active ? "#fff" : "#aaa", fontWeight: active ? 600 : 400,
            fontSize: 14, transition: "all .15s",
          }}>
            <span>{icon}</span>{label}
          </div>
        );
      })}

      {/* Logout */}
      <div style={{ marginTop: "auto", padding: "16px 20px", borderTop: "1px solid #2d3450" }}>
        <div onClick={logout} style={{ cursor: "pointer", color: "#aaa", fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
          <span>🚪</span> Logout
        </div>
      </div>
    </div>
  );
}
