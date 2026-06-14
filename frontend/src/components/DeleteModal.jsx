export default function DeleteModal({ product, onCancel, onConfirm, loading }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: 14, width: 420, padding: "28px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontWeight: 700, fontSize: 17, color: "#1a2356" }}>Delete Product</span>
          <button onClick={onCancel} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#888" }}>✕</button>
        </div>
        <p style={{ fontSize: 14, color: "#555", marginBottom: 24, lineHeight: 1.6 }}>
          Are you sure you really want to delete this Product{" "}
          <strong>"{product.name}"</strong>?
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button onClick={onCancel} style={{ padding: "9px 22px", borderRadius: 8, border: "1.5px solid #ddd", background: "#fff", cursor: "pointer", fontWeight: 600 }}>Cancel</button>
          <button onClick={onConfirm} disabled={loading} style={{
            padding: "9px 22px", borderRadius: 8, border: "none",
            background: loading ? "#f87171" : "#ef4444", color: "#fff",
            cursor: loading ? "not-allowed" : "pointer", fontWeight: 700,
          }}>
            {loading ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
