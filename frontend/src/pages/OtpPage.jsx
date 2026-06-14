import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { verifyOtp, sendOtp } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function OtpPage() {
  const { state } = useLocation();
  const navigate  = useNavigate();
  const { login } = useAuth();
  const identifier = state?.identifier;
  const [devOtp, setDevOtp] = useState(state?.devOtp || "");

  const [otp,     setOtp]     = useState(["", "", "", "", "", ""]);
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const [timer,   setTimer]   = useState(20);
  const refs = useRef([]);

  // Redirect if no identifier
  useEffect(() => { if (!identifier) navigate("/login"); }, [identifier]);

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return;
    const iv = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(iv);
  }, [timer]);

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp]; next[i] = val;
    setOtp(next);
    setError("");
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) { setError("Please enter a valid OTP"); return; }
    setLoading(true);
    setError("");
    try {
      const res = await verifyOtp(identifier, code);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    try {
      const res = await sendOtp(identifier);
      setDevOtp(res.data?.devOtp || devOtp);
      setOtp(["", "", "", "", "", ""]);
      setError("");
      setTimer(20);
      refs.current[0]?.focus();
    } catch { setError("Failed to resend OTP"); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", display: "flex", boxShadow: "0 8px 40px rgba(0,0,0,.1)", minHeight: 560 }}>
        <HeroPanel />
        <div style={{ width: 380, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 48px" }}>
          <h2 style={{ fontWeight: 800, fontSize: 22, color: "#1a2356", marginBottom: 6 }}>Login to your Productr Account</h2>
          <p style={{ fontSize: 13, color: "#888", marginBottom: 24 }}>OTP sent to <strong>{identifier}</strong></p>
          {devOtp && (
            <p style={{ fontSize: 13, color: "#444", marginBottom: 24 }}>
              Development OTP: <strong>{devOtp}</strong>
            </p>
          )}

          <label style={{ fontSize: 13, fontWeight: 600, color: "#333", marginBottom: 10, display: "block" }}>Enter OTP</label>
          <div style={{ display: "flex", gap: 8, marginBottom: error ? 6 : 18 }}>
            {otp.map((d, i) => (
              <input key={i} ref={(el) => (refs.current[i] = el)}
                value={d} maxLength={1}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKey(i, e)}
                style={{
                  width: 46, height: 52, textAlign: "center", fontSize: 20, fontWeight: 700,
                  border: `2px solid ${error ? "#ef4444" : "#e0e0e0"}`,
                  borderRadius: 10, outline: "none",
                }} />
            ))}
          </div>
          {error && <div style={{ color: "#ef4444", fontSize: 12, marginBottom: 12 }}>{error}</div>}

          <button onClick={handleVerify} disabled={loading} style={{
            width: "100%", padding: 13, background: loading ? "#93a3d4" : "#2233a8",
            color: "#fff", border: "none", borderRadius: 10, fontWeight: 700,
            fontSize: 15, cursor: loading ? "not-allowed" : "pointer", marginBottom: 16,
          }}>
            {loading ? "Verifying…" : "Enter your OTP"}
          </button>

          <div style={{ textAlign: "center", fontSize: 13, color: "#aaa" }}>
            Didnt recieve OTP?{" "}
            {timer > 0
              ? <span style={{ color: "#2233a8", fontWeight: 700 }}>Resend in {timer}s</span>
              : <span onClick={handleResend} style={{ color: "#2233a8", fontWeight: 700, cursor: "pointer" }}>Resend</span>}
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
      display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: 32,
    }}>
      <div style={{ position: "absolute", top: 16, left: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontWeight: 800, fontSize: 18, color: "#1a2356" }}>Productr</span>
        <span>🍪</span>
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
