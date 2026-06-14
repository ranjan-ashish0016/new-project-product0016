import { useState, useRef } from "react";

const TYPES = ["Foods", "Electronics", "Clothes", "Beauty Products", "Others"];
const NAVY  = "#1a2356";
const BLUE  = "#2233a8";

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = (err) => ({
  width: "100%", padding: "10px 12px",
  border: `1.5px solid ${err ? "#ef4444" : "#e0e0e0"}`,
  borderRadius: 8, fontSize: 14, outline: "none", background: "#fff",
});

export default function ProductModal({ initial, onClose, onSave, loading }) {
  const isEdit = !!initial;

  const [form, setForm] = useState({
    name:             initial?.name || "",
    type:             initial?.type || "",
    stock:            initial?.stock ?? "",
    mrp:              initial?.mrp ?? "",
    sellingPrice:     initial?.sellingPrice ?? "",
    brandName:        initial?.brandName || "",
    exchangeEligible: initial?.exchangeEligible || "Yes",
    images:           initial?.images || [],
  });
  const [errors,   setErrors]   = useState({});
  const [typeOpen, setTypeOpen] = useState(false);
  const [exchOpen, setExchOpen] = useState(false);
  const fileRef = useRef();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())          e.name = "Required";
    if (!form.type)                 e.type = "Required";
    if (form.stock === "")          e.stock = "Required";
    if (form.mrp === "")            e.mrp = "Required";
    if (form.sellingPrice === "")   e.sellingPrice = "Required";
    if (!form.brandName.trim())     e.brandName = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleFiles = (e) => {
    Array.from(e.target.files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => set("images", (prev) => [...prev, ev.target.result]);
      // Note: using functional update inside FileReader cb requires a workaround
      reader.readAsDataURL(file);
    });
    // Reset input so same file can be re-selected
    e.target.value = "";
  };

  // FileReader uses closure — collect all then set
  const handleFilesFixed = (e) => {
    const files = Array.from(e.target.files);
    const promises = files.map(
      (file) =>
        new Promise((res) => {
          const r = new FileReader();
          r.onload = (ev) => res(ev.target.result);
          r.readAsDataURL(file);
        })
    );
    Promise.all(promises).then((urls) =>
      setForm((f) => ({ ...f, images: [...f.images, ...urls] }))
    );
    e.target.value = "";
  };

  const removeImg = (i) =>
    setForm((f) => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }));

  const handleSave = () => {
    if (!validate()) return;
    onSave(form);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: 16, width: 530, maxHeight: "92vh", overflowY: "auto", padding: "28px 32px", position: "relative" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <span style={{ fontWeight: 700, fontSize: 18, color: NAVY }}>{isEdit ? "Edit Product" : "Add Product"}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#888" }}>✕</button>
        </div>

        {/* Product Name */}
        <Field label="Product Name">
          <input value={form.name} onChange={(e) => set("name", e.target.value)}
            placeholder="Enter product name" style={inputStyle(errors.name)} />
          {errors.name && <span style={{ color: "#ef4444", fontSize: 11 }}>{errors.name}</span>}
        </Field>

        {/* Product Type */}
        <Field label="Product Type">
          <div style={{ position: "relative" }}>
            <div onClick={() => setTypeOpen((o) => !o)} style={{
              ...inputStyle(errors.type), display: "flex", justifyContent: "space-between",
              alignItems: "center", cursor: "pointer", color: form.type ? "#222" : "#aaa",
            }}>
              {form.type || "Select product type"} <span>▾</span>
            </div>
            {typeOpen && (
              <div style={{ position: "absolute", top: "110%", left: 0, right: 0, background: "#fff", border: "1.5px solid #e0e0e0", borderRadius: 8, zIndex: 20, boxShadow: "0 4px 16px rgba(0,0,0,.1)" }}>
                {TYPES.map((t) => (
                  <div key={t} onClick={() => { set("type", t); setTypeOpen(false); }}
                    style={{ padding: "10px 14px", cursor: "pointer", fontSize: 14, background: form.type === t ? "#f0f4ff" : "#fff" }}>
                    {t}
                  </div>
                ))}
              </div>
            )}
            {errors.type && <span style={{ color: "#ef4444", fontSize: 11 }}>{errors.type}</span>}
          </div>
        </Field>

        {/* Numeric fields */}
        {[
          { label: "Quantity Stock", key: "stock", ph: "Total numbers of Stock available" },
          { label: "MRP",            key: "mrp",   ph: "Maximum retail price" },
          { label: "Selling Price",  key: "sellingPrice", ph: "Actual selling price" },
        ].map(({ label, key, ph }) => (
          <Field key={key} label={label}>
            <input type="number" min="0" value={form[key]} onChange={(e) => set(key, e.target.value)}
              placeholder={ph} style={inputStyle(errors[key])} />
            {errors[key] && <span style={{ color: "#ef4444", fontSize: 11 }}>{errors[key]}</span>}
          </Field>
        ))}

        {/* Brand Name */}
        <Field label="Brand Name">
          <input value={form.brandName} onChange={(e) => set("brandName", e.target.value)}
            placeholder="Enter brand name" style={inputStyle(errors.brandName)} />
          {errors.brandName && <span style={{ color: "#ef4444", fontSize: 11 }}>{errors.brandName}</span>}
        </Field>

        {/* Upload Images */}
        <Field label={
          <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            Upload Product Images
            {form.images.length > 0 && (
              <span onClick={() => fileRef.current.click()} style={{ color: BLUE, fontWeight: 600, cursor: "pointer", fontSize: 12 }}>
                Add More Photos
              </span>
            )}
          </span>
        }>
          <div style={{ border: "1.5px dashed #ddd", borderRadius: 10, padding: 16, minHeight: 80 }}>
            {form.images.length === 0 ? (
              <div onClick={() => fileRef.current.click()} style={{ textAlign: "center", cursor: "pointer" }}>
                <div style={{ color: "#aaa", fontSize: 13 }}>Enter Description</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Browse</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {form.images.map((img, i) => (
                  <div key={i} style={{ position: "relative" }}>
                    <img src={img} alt="" style={{ width: 62, height: 62, objectFit: "cover", borderRadius: 6, border: "1px solid #eee" }} />
                    <button onClick={() => removeImg(i)} style={{
                      position: "absolute", top: -6, right: -6, width: 18, height: 18,
                      borderRadius: "50%", background: "#555", color: "#fff", border: "none",
                      cursor: "pointer", fontSize: 10,
                    }}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" multiple accept="image/*" style={{ display: "none" }} onChange={handleFilesFixed} />
        </Field>

        {/* Exchange Eligibility */}
        <Field label="Exchange or return eligibility">
          <div style={{ position: "relative" }}>
            <div onClick={() => setExchOpen((o) => !o)} style={{
              ...inputStyle(false), display: "flex", justifyContent: "space-between",
              alignItems: "center", cursor: "pointer",
            }}>
              {form.exchangeEligible} <span>▾</span>
            </div>
            {exchOpen && (
              <div style={{ position: "absolute", top: "110%", left: 0, right: 0, background: "#fff", border: "1.5px solid #e0e0e0", borderRadius: 8, zIndex: 20 }}>
                {["Yes", "No"].map((v) => (
                  <div key={v} onClick={() => { set("exchangeEligible", v); setExchOpen(false); }}
                    style={{ padding: "10px 14px", cursor: "pointer", fontSize: 14 }}>{v}</div>
                ))}
              </div>
            )}
          </div>
        </Field>

        {/* Submit */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
          <button onClick={handleSave} disabled={loading} style={{
            background: loading ? "#93a3d4" : BLUE, color: "#fff", border: "none",
            borderRadius: 10, padding: "12px 36px", fontWeight: 700, fontSize: 15,
            cursor: loading ? "not-allowed" : "pointer",
          }}>
            {loading ? "Saving…" : isEdit ? "Save Changes" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
