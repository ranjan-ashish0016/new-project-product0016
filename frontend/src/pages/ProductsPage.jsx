import { useState } from "react";
import TopBar from "../components/TopBar";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import DeleteModal from "../components/DeleteModal";
import Toast from "../components/Toast";
import { useProducts } from "../hooks/useProducts";

const BLUE = "#2233a8";

export default function ProductsPage() {
  const { products, loading, error, addProduct, editProduct, removeProduct, publishProduct } = useProducts();
  const [showAdd,    setShowAdd]  = useState(false);
  const [editTarget, setEdit]     = useState(null);
  const [delTarget,  setDel]      = useState(null);
  const [saving,     setSaving]   = useState(false);
  const [deleting,   setDeleting] = useState(false);
  const [toast,      setToast]    = useState(null);

  const show = (msg, type = "success") => setToast({ msg, type });

  const handleAdd = async (data) => {
    setSaving(true);
    try {
      await addProduct(data);
      setShowAdd(false);
      show("Product created successfully");
    } catch (err) {
      show(err.response?.data?.message || "Failed to create product", "error");
    } finally { setSaving(false); }
  };

  const handleEdit = async (data) => {
    setSaving(true);
    try {
      await editProduct(editTarget._id, data);
      setEdit(null);
      show("Product updated successfully");
    } catch (err) {
      show(err.response?.data?.message || "Failed to update", "error");
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await removeProduct(delTarget._id);
      setDel(null);
      show("Product Deleted Successfully");
    } catch { show("Failed to delete", "error"); }
    finally { setDeleting(false); }
  };

  const handlePublish = async (id) => {
    try {
      const res = await publishProduct(id);
      show(res.message);
    } catch { show("Failed to update publish status", "error"); }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
      <TopBar title="Products" showSearch />
      <div style={{ padding: "24px" }}>
        {/* Header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <span style={{ fontWeight: 700, fontSize: 20, color: "#1a2356" }}>Products</span>
          <button onClick={() => setShowAdd(true)} style={{
            background: "none", border: "none", color: BLUE, fontWeight: 700,
            fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
          }}>+ Add Products</button>
        </div>

        {loading && <Spinner />}
        {error   && <div style={{ color: "#ef4444" }}>{error}</div>}

        {!loading && products.length === 0 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 16 }}>
            <div style={{ color: BLUE, fontSize: 52 }}>⊞+</div>
            <div style={{ fontWeight: 700, fontSize: 18, color: "#333" }}>Feels a little empty over here...</div>
            <div style={{ color: "#aaa", fontSize: 14, textAlign: "center", lineHeight: 1.7 }}>
              You can create products without connecting store<br />you can add products to store anytime
            </div>
            <button onClick={() => setShowAdd(true)} style={{
              background: BLUE, color: "#fff", border: "none", borderRadius: 10,
              padding: "13px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer",
            }}>Add your Products</button>
          </div>
        )}

        {!loading && products.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            {products.map((p) => (
              <ProductCard key={p._id} product={p}
                onPublish={handlePublish}
                onEdit={setEdit}
                onDelete={setDel}
              />
            ))}
          </div>
        )}
      </div>

      {showAdd    && <ProductModal onClose={() => setShowAdd(false)} onSave={handleAdd} loading={saving} />}
      {editTarget && <ProductModal initial={editTarget} onClose={() => setEdit(null)} onSave={handleEdit} loading={saving} />}
      {delTarget  && <DeleteModal product={delTarget} onCancel={() => setDel(null)} onConfirm={handleDelete} loading={deleting} />}
      {toast      && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 48 }}>
      <div style={{ width: 36, height: 36, border: "4px solid #e0e0e0", borderTopColor: "#2233a8", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
    </div>
  );
}
