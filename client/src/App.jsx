import { useState, useEffect } from "react";
import * as api from "./api/productApi";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.getProducts();
      setProducts(res.data.data);
      setError("");
    } catch (err) {
      // No err.response means the server never answered — it's down.
      setError(err.response?.data?.error || "Cannot reach the API on port 5000");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSave = async (data) => {
    try {
      if (editing) {
        await api.updateProduct(editing._id, data);
      } else {
        await api.createProduct(data);
      }
      setEditing(null);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || "Save failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.deleteProduct(id);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || "Delete failed");
    }
  };

  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="container">
      <header className="masthead">
        <h1>Inventory</h1>
        <div className="stats">
          <span>
            <strong>{products.length}</strong> products
          </span>
          <span>
            <strong>
              {new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(totalValue)}
            </strong>{" "}
            total value
          </span>
        </div>
      </header>

      <ProductForm
        onSave={handleSave}
        editing={editing}
        onCancel={() => setEditing(null)}
      />

      {error && (
        <p className="error">
          {error}
          <button className="ghost" onClick={fetchProducts}>
            Retry
          </button>
        </p>
      )}

      {loading ? (
        <p className="empty">Loading...</p>
      ) : (
        <ProductList
          products={products}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
