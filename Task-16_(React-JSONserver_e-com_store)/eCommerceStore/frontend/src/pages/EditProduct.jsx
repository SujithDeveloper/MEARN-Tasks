import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import ProductForm from '../components/ProductForm'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { getProductAPI, updateProductAPI } from '../services/apiService'

function EditProduct() {

  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Fetch existing product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductAPI(id)
        setProduct(response.data)

      } catch (error) {
        setError('Product not found or API unavailable')

      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])


  // Update product
  const handleUpdateProduct = async (updatedData) => {

    if (saving) return

    try {
      setSaving(true)
      await updateProductAPI(id, updatedData)
      toast.success('Product updated successfully')
      navigate(`/products/${id}`)

    } catch (error) {
      toast.error('Unable to update product')

    } finally {
      setSaving(false)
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
          to={`/products/${id}`}
          className="text-decoration-none"
        >
          ← Back to Details
        </Link>
        <h1 className="page-title mt-3">
          Edit Product
        </h1>
      </div>

      <ProductForm initialData={product} onSubmit={handleUpdateProduct} submitText={saving ? 'Updating...' : 'Update Product'} />
    </>
  )
}

export default EditProduct