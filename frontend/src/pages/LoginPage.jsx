import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp } from "../services/api";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [error,      setError]      = useState("");
  const [loading,    setLoading]    = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!identifier.trim()) { setError("Please enter your email or phone number"); return; }
    setLoading(true);
    setError("");
    try {
      const res = await sendOtp(identifier.trim());
      navigate("/otp", {
        state: {
          identifier: identifier.trim(),
          devOtp: res.data?.devOtp,
        },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", display: "flex", boxShadow: "0 8px 40px rgba(0,0,0,.1)", minHeight: 560 }}>

        {/* Hero */}
        <HeroPanel />

        {/* Form */}
        <div style={{ width: 380, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 48px" }}>
          <h2 style={{ fontWeight: 800, fontSize: 22, color: "#1a2356", marginBottom: 28 }}>
            Login to your Productr Account
          </h2>

          <label style={{ fontSize: 13, fontWeight: 600, color: "#333", marginBottom: 8, display: "block" }}>
            Email or Phone number
          </label>
          <input
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            placeholder="Enter email or phone number"
            style={{ padding: "11px 14px", border: `1.5px solid ${error ? "#ef4444" : "#e0e0e0"}`, borderRadius: 10, fontSize: 14, outline: "none", marginBottom: 8, width: "100%" }}
          />
          {error && <div style={{ color: "#ef4444", fontSize: 12, marginBottom: 8 }}>{error}</div>}

          <button onClick={handleLogin} disabled={loading} style={{
            width: "100%", padding: 13, background: loading ? "#93a3d4" : "#2233a8",
            color: "#fff", border: "none", borderRadius: 10, fontWeight: 700,
            fontSize: 15, cursor: loading ? "not-allowed" : "pointer", marginBottom: 28, marginTop: 6,
          }}>
            {loading ? "Sending OTP…" : "Login"}
          </button>

          <div style={{ border: "1.5px solid #eee", borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
            <div style={{ color: "#aaa", fontSize: 13 }}>Don't have a Productr Account</div>
            <div style={{ color: "#2233a8", fontWeight: 700, fontSize: 14, cursor: "pointer", marginTop: 4 }}>SignUp Here</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroPanel() {
  return (
    <div style={{
      width: 480, background: "linear-gradient(135deg, #c7d2fe 0%, #e0e7ff 40%, #fce7f3 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", padding: 32,
    }}>
      <div style={{ position: "absolute", top: 16, left: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontWeight: 800, fontSize: 18, color: "#1a2356" }}>Productr</span>
        <span style={{ fontSize: 18 }}>🍪</span>
      </div>
      <div style={{
        background: "linear-gradient(160deg, #f97316 0%, #f59e0b 60%, #292524 100%)",
        borderRadius: 20, padding: "28px 24px 16px", textAlign: "center", maxWidth: 220,
        boxShadow: "0 8px 32px rgba(0,0,0,.2)",
      }}>
        <div style={{ fontSize: 80 }}>🏃</div>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, marginTop: 8 }}>Uplist your<br />product to market</div>
      </div>
    </div>
  );
}
