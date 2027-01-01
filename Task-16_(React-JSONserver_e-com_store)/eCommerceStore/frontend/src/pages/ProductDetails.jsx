import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaEdit } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { getProductAPI, deleteProductAPI } from '../services/apiService'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function ProductDetails() {

  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductAPI(id)
        setProduct(response.data)

      } catch (error) {
        setError('Product not found')

      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])


  // Delete product
  const handleDelete = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?')

    if (!confirmDelete) return
    try {
      await deleteProductAPI(id)
      toast.success('Product deleted successfully')
      navigate('/products')

    } catch (error) {
      toast.error('Unable to delete product')
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  return (
    <>
      <div className="mb-4">
        <Link
          to="/products"
          className="text-decoration-none"
        >
          ← Back to Products
        </Link>
      </div>

      <div className="panel">
        <div className="row g-4 align-items-center">

          {/* Product Image */}
          <div className="col-md-5">
            <img
              className="detail-image"
              src={
                product.image ||
                'https://placehold.co/600x400?text=Product'
              }
              alt={product.name}
            />
          </div>

          {/* Product Information */}
          <div className="col-md-7">
            <span className="badge badge-soft mb-3">
              {product.category}
            </span>
            <h1 className="page-title mb-3">
              {product.name}
            </h1>
            <h3 className="fw-bold text-primary mb-4">
              ₹{Number(product.price).toLocaleString('en-IN')}
            </h3>
            <p>
              <strong>Rating:</strong> ★ {product.rating}/5
            </p>
            <p>
              <strong>Available Stock:</strong> {product.stock}
            </p>
            <p>
              <strong>Product ID:</strong> {product.id}
            </p>
            <div className="d-flex gap-2 mt-4">
              <Link
                to={`/products/${id}/edit`}
                className="btn btn-primary"
              >
                <FaEdit className="me-2" />
                Edit Product
              </Link>
              <button
                onClick={handleDelete}
                className="btn btn-outline-danger"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetails