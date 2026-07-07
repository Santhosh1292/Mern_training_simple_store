import { useEffect, useState } from "react";
import ListCard from "../components/ListCard";
import ProductForm from "../components/ProductForm";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../services/product.service";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await getProducts();
      setProducts(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(data) {
    try {
      if (editing) {
        await updateProduct(editing._id || editing.id, data);
      } else {
        await createProduct(data);
      }
      setShowForm(false);
      setEditing(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(item) {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteProduct(item._id || item.id);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  }

  function handleEdit(item) {
    setEditing(item);
    setShowForm(true);
  }

  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Product Catalog</h1>
          <p className="page-description">Manage your inventory, update listings, and keep product details fresh.</p>
        </div>
        <button className="button-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          Add Product
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="metric-card">
          <div className="metric-label">Total Products</div>
          <div className="metric-value">{products.length}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Active Listings</div>
          <div className="metric-value">{products.length}</div>
        </div>
      </div>

      {showForm && (
        <div className="form-card">
          <ProductForm initial={editing || {}} onCancel={() => { setShowForm(false); setEditing(null); }} onSave={handleSave} />
        </div>
      )}

      {loading ? (
        <p className="empty-state">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="empty-state">No products available. Add new products to build your catalog.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ListCard key={product._id || product.id} data={product} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}