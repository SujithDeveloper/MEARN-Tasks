import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ProductForm from '../components/ProductForm'
import { addProductAPI } from '../services/apiService'

function AddProduct() {

  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  const handleAddProduct = async (productData) => {

    // Prevent multiple submissions
    if (saving) return
    try {
      setSaving(true)
      await addProductAPI(productData)
      toast.success('Product added successfully')
      navigate('/products')

    } catch (error) {
      toast.error('Unable to add product. Please try again.')

    } finally {
      setSaving(false)
    }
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
        <h1 className="page-title mt-3">
          Add Product
        </h1>
        <p className="muted">
          Enter the product information below.
        </p>
      </div>
      <ProductForm onSubmit={handleAddProduct} submitText={saving ? 'Saving...' : 'Add Product'}
      />
    </>
  )
}

export default AddProduct