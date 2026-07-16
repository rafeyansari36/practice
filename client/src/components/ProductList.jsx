const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return <p className="empty">No products yet. Add one above.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th className="num">Price</th>
            <th className="num">Qty</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td className="name">{p.name}</td>
              <td>
                <span className="chip">{p.category}</span>
              </td>
              <td className="num">{formatPrice(p.price)}</td>
              <td className="num">
                <span className={p.quantity === 0 ? "qty out" : "qty"}>
                  {p.quantity}
                </span>
              </td>
              <td className="row-actions">
                <button className="ghost" onClick={() => onEdit(p)}>
                  Edit
                </button>
                <button className="danger" onClick={() => onDelete(p._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
