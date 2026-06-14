import { useState } from "react";
import TopBar from "../components/TopBar";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import DeleteModal from "../components/DeleteModal";
import Toast from "../components/Toast";
import { useProducts } from "../hooks/useProducts";

const BLUE = "#2233a8";

function EmptyState({ label, sub }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 100, gap: 14 }}>
      <div style={{ color: BLUE, fontSize: 48, lineHeight: 1 }}>⊞+</div>
      <div style={{ fontWeight: 700, fontSize: 16, color: "#333" }}>No {label} Products</div>
      <div style={{ color: "#aaa", fontSize: 13, textAlign: "center", maxWidth: 260, lineHeight: 1.6 }}>{sub}</div>
    </div>
  );
}

export default function HomePage() {
  const { products, loading, error, addProduct, editProduct, removeProduct, publishProduct } = useProducts();
  const [tab, setTab]           = useState("published");
  const [editTarget, setEdit]   = useState(null);
  const [delTarget, setDel]     = useState(null);
  const [saving, setSaving]     = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast]       = useState(null);

  const show = (msg, type = "success") => setToast({ msg, type });

  const list = products.filter((p) => (tab === "published" ? p.published : !p.published));

  const handleSave = async (data) => {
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
      show("Product deleted successfully");
    } catch { show("Failed to delete", "error"); }
    finally { setDeleting(false); }
  };

  const handlePublish = async (id) => {
    try {
      const res = await publishProduct(id);
      show(res.message);
    } catch { show("Failed to update publish status", "error"); }
  };

  if (loading) return <Spinner />;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
      <TopBar title="Home" />
      <div style={{ padding: "0 24px 24px" }}>
        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "2px solid #eee", marginBottom: 24, marginTop: 4 }}>
          {["published", "unpublished"].map((t) => (
            <div key={t} onClick={() => setTab(t)} style={{
              padding: "12px 16px", cursor: "pointer", fontSize: 15,
              fontWeight: tab === t ? 700 : 400,
              color: tab === t ? BLUE : "#aaa",
              borderBottom: tab === t ? `2px solid ${BLUE}` : "2px solid transparent",
              marginBottom: -2, textTransform: "capitalize",
            }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </div>
          ))}
        </div>

        {error && <div style={{ color: "#ef4444", padding: "8px 0" }}>{error}</div>}

        {list.length === 0 ? (
          <EmptyState
            label={tab === "published" ? "Published" : "Unpublished"}
            sub={tab === "published"
              ? "Your Published Products will appear here\nCreate your first product to publish"
              : "Your Unpublished Products will appear here\nCreate your first product to submit"}
          />
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            {list.map((p) => (
              <ProductCard key={p._id} product={p}
                onPublish={handlePublish}
                onEdit={setEdit}
                onDelete={setDel}
              />
            ))}
          </div>
        )}
      </div>

      {editTarget && <ProductModal initial={editTarget} onClose={() => setEdit(null)} onSave={handleSave} loading={saving} />}
      {delTarget  && <DeleteModal product={delTarget} onCancel={() => setDel(null)} onConfirm={handleDelete} loading={deleting} />}
      {toast      && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 36, height: 36, border: "4px solid #e0e0e0", borderTopColor: "#2233a8", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
    </div>
  );
}
