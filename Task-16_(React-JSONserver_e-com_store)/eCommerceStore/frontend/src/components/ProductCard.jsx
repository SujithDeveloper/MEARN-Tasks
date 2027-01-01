import { Link } from 'react-router-dom'
import { FaStar, FaEye, FaEdit, FaTrash } from 'react-icons/fa'

function ProductCard({ product, onDelete }) {

  return (
    <div className="col-md-6 col-lg-4 col-xl-3">
      <div className="product-card">
        <img
          src={product.image || 'https://placehold.co/400x300?text=Product'}
          alt={product.name}
        />
        <div className="mt-3">
          <span className="badge badge-soft">
            {product.category}
          </span>
          <h5 className="fw-bold mt-2">
            {product.name}
          </h5>
          <h5 className="text-primary fw-bold">
            ₹{Number(product.price).toLocaleString('en-IN')}
          </h5>
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-warning">
              <FaStar /> {product.rating}
            </span>
            <span className={
              product.stock > 0
                ? "badge text-bg-success"
                : "badge text-bg-danger"
            }>
              {product.stock > 0
                ? `${product.stock} in stock`
                : "Out of stock"}
            </span>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <Link
              to={`/products/${product.id}`}
              className="action-btn"
              title="View"
            >
              <FaEye />
            </Link>
            <Link
              to={`/products/${product.id}/edit`}
              className="action-btn"
              title="Edit"
            >
              <FaEdit />
            </Link>
            <button
              className="action-btn"
              title="Delete"
              onClick={() => onDelete(product)}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard