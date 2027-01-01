import { Link } from 'react-router-dom'
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa'

function ProductTable({ products, onDelete }) {

  if (products.length === 0) {
    return (
      <div className="empty-state">
        No products match your search.
      </div>
    )
  }

  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
 <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="d-flex align-items-center gap-3">
                  <img
                    className="product-thumb"
                    src={product.image || 'https://placehold.co/100x100?text=Product'}
                    alt={product.name}
                  />
                  <strong>{product.name}</strong>
                </div>
              </td>
              <td>{product.category}</td>
              <td>
                ₹{Number(product.price).toLocaleString('en-IN')}
              </td>
              <td>
                <span className={
                  `badge ${
                    product.stock > 0
                      ? 'text-bg-success'
                      : 'text-bg-danger'
                  }`
                }>
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : 'Out of stock'}
                </span>
              </td>
              <td>
                ★ {product.rating}
              </td>
              <td>
                <Link
                  title="View"
                  className="action-btn"
                  to={`/products/${product.id}`}
                >
                  <FaEye />
                </Link>
                <Link
                  title="Edit"
                  className="action-btn"
                  to={`/products/${product.id}/edit`}
                >
                  <FaEdit />
                </Link>
                <button
                  title="Delete"
                  className="action-btn"
                  onClick={() => onDelete(product)}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable