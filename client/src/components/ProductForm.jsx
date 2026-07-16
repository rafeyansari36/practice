import { useState, useEffect } from "react";

// Must match the enum in models/product.model.js
const CATEGORIES = ["Electronics", "Clothing", "Books", "Home", "Other"];

const EMPTY = { name: "", price: "", quantity: "", category: "Other" };

function ProductForm({ onSave, editing, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  // When the parent hands us a product to edit, fill the inputs.
  // When it hands us null, reset back to blank.
  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        price: editing.price,
        quantity: editing.quantity,
        category: editing.category,
      });
    } else {
      setForm(EMPTY);
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity || 0),
    });
    setForm(EMPTY);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "Edit product" : "Add product"}</h2>

      <div className="fields">
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Laptop"
            required
          />
        </label>

        <label>
          Price
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="75000"
            required
          />
        </label>

        <label>
          Quantity
          <input
            name="quantity"
            type="number"
            min="0"
            value={form.quantity}
            onChange={handleChange}
            placeholder="10"
          />
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="actions">
        <button type="submit" className="primary">
          {editing ? "Update" : "Add"}
        </button>
        {editing && (
          <button type="button" className="ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ProductForm;
