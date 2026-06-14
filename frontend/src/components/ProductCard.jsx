import { useState } from "react";

export default function ProductCard({ product, onPublish, onEdit, onDelete }) {
  const [imgIdx, setImgIdx] = useState(0);
  const imgs = product.images || [];

  return (
    <div style={{
      background: "#fff", borderRadius: 14, overflow: "hidden",
      boxShadow: "0 2px 12px rgba(0,0,0,.07)", width: 290, flexShrink: 0,
    }}>
      {/* Image area */}
      <div style={{ position: "relative", background: "#f8f8f8", height: 165, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {imgs.length > 0 ? (
          <img src={imgs[imgIdx]} alt={product.name}
            style={{ maxHeight: 145, maxWidth: "90%", objectFit: "contain" }}
            onError={(e) => { e.target.style.display = "none"; }} />
        ) : (
          <span style={{ fontSize: 48 }}>📦</span>
        )}
        {/* Dots */}
        <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 4 }}>
          {(imgs.length > 1 ? imgs : [null]).map((_, i) => (
            <div key={i} onClick={() => setImgIdx(i)} style={{
              width: 7, height: 7, borderRadius: "50%",
              background: i === imgIdx ? "#ef4444" : "#ddd",
              cursor: imgs.length > 1 ? "pointer" : "default",
            }} />
          ))}
        </div>
      </div>

      {/* Details */}
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e", marginBottom: 10 }}>{product.name}</div>
        {[
          ["Product type -",           product.type],
          ["Quantity Stock -",         product.stock],
          ["MRP-",                     `₹ ${product.mrp}`],
          ["Selling Price -",          `₹ ${product.sellingPrice}`],
          ["Brand Name -",             product.brandName],
          ["Total Number of images -", imgs.length],
          ["Exchange Eligibility -",   product.exchangeEligible],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginBottom: 3 }}>
            <span>{k}</span>
            <span style={{ color: "#222", fontWeight: 500 }}>{v}</span>
          </div>
        ))}

        {/* Actions */}
        <div style={{ display: "flex", gap: 8, marginTop: 14, alignItems: "center" }}>
          <button onClick={() => onPublish(product._id)} style={{
            flex: 1, padding: "9px 0", borderRadius: 8, border: "none", cursor: "pointer",
            fontWeight: 700, fontSize: 13,
            background: product.published ? "#22c55e" : "#2233a8", color: "#fff",
          }}>
            {product.published ? "Unpublish" : "Publish"}
          </button>
          <button onClick={() => onEdit(product)} style={{
            flex: 1, padding: "9px 0", borderRadius: 8,
            border: "1.5px solid #ddd", background: "#fff",
            cursor: "pointer", fontWeight: 600, fontSize: 13, color: "#333",
          }}>Edit</button>
          <button onClick={() => onDelete(product)} style={{
            width: 36, height: 36, borderRadius: 8, border: "1.5px solid #ddd",
            background: "#fff", cursor: "pointer", fontSize: 16,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>🗑️</button>
        </div>
      </div>
    </div>
  );
}
