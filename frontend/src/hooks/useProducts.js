import { useState, useEffect, useCallback } from "react";
import * as api from "../services/api";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getProducts();
      setProducts(res.data.products);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const addProduct = async (data) => {
    const res = await api.createProduct(data);
    setProducts((prev) => [res.data.product, ...prev]);
    return res.data.product;
  };

  const editProduct = async (id, data) => {
    const res = await api.updateProduct(id, data);
    setProducts((prev) => prev.map((p) => (p._id === id ? res.data.product : p)));
    return res.data.product;
  };

  const removeProduct = async (id) => {
    await api.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  const publishProduct = async (id) => {
    const res = await api.togglePublish(id);
    setProducts((prev) => prev.map((p) => (p._id === id ? res.data.product : p)));
    return res.data;
  };

  return { products, loading, error, fetchProducts, addProduct, editProduct, removeProduct, publishProduct };
}
