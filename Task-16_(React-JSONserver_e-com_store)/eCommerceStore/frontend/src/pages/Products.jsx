import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlus } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { getAllProductsAPI, deleteProductAPI } from '../services/apiService'
import ProductTable from '../components/ProductTable'
import SearchBar from '../components/SearchBar'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function Products() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [stock, setStock] = useState('All')
  const [sort, setSort] = useState('name-asc')
  const [page, setPage] = useState(1)
  const productsPerPage = 6

  // Fetch all products
  const fetchProducts = useCallback(async () => {

    try {
      setLoading(true)
      setError('')
      const response = await getAllProductsAPI()
      setProducts(response.data)

    } catch (error) {
      setError('Could not fetch products. Make sure JSON Server is running on port 3000.')

    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  // Get unique categories
  const categories = useMemo(() => {
    return ['All',...new Set(products.map(product => product.category))]
  }, [products])

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let data = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || product.category === category

      const matchesStock =stock === 'All' ||
        (stock === 'In stock' && Number(product.stock) > 0) ||
        (stock === 'Out of stock' && Number(product.stock) === 0)

      return (matchesSearch && matchesCategory && matchesStock)
    })

    // Sorting
    if (sort === 'price-low') {
      data.sort((a, b) => a.price - b.price)

    } else if (sort === 'price-high') {
      data.sort((a, b) => b.price - a.price)

    } else if (sort === 'name-desc') {
      data.sort((a, b) => b.name.localeCompare(a.name))

    } else {
      data.sort((a, b) => a.name.localeCompare(b.name))
    }

    return data
  }, [products, search, category, stock, sort])

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage)
  )

  const currentProducts = filteredProducts.slice(
    (page - 1) * productsPerPage,
    page * productsPerPage
  )

  // Delete product
  const handleDelete = async (product) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${product.name}?`)

    if (!confirmDelete) return

    try {
      await deleteProductAPI(product.id)
      setProducts(prev => prev.filter(item => item.id !== product.id))
      toast.success('Product deleted successfully')

    } catch (error) {
      toast.error('Unable to delete product')
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (<ErrorMessage message={error} onRetry={fetchProducts} />)
  }

  return (
    <>
      {/* Page Heading */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="muted mb-0">
            {products.length} products in your catalogue
          </p>
        </div>

        <Link
          to="/products/add"
          className="btn btn-primary"
        >
          <FaPlus className="me-2" />
          Add Product
        </Link>
      </div>

      <div className="panel">

        {/* Search and Filters */}
        <div className="row g-2 mb-3">
          <div className="col-lg-4">
            <SearchBar value={search} onChange={(value) => { setSearch(value)
                setPage(1)
              }}
              placeholder="Search product name..."
            />
          </div>

          {/* Category Filter */}
          <div className="col-6 col-lg-3">
            <select
              className="form-select"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
                setPage(1)
              }}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div className="col-6 col-lg-2">
            <select
              className="form-select"
              value={stock}
              onChange={(e) => {
                setStock(e.target.value)
                setPage(1)
              }}
            >
              <option value="All">All Stock</option>
              <option value="In stock">In Stock</option>
              <option value="Out of stock">Out of Stock</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="col-lg-3">
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="name-asc">Name: A-Z</option>
              <option value="name-desc">Name: Z-A</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Table */}
        <ProductTable
          products={currentProducts}
          onDelete={handleDelete}
        />

        {/* Pagination */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mt-3">
          <small className="muted">
            Showing {
              filteredProducts.length === 0
                ? 0
                : (page - 1) * productsPerPage + 1
            }
            {' '}
            to {
              Math.min(
                page * productsPerPage,
                filteredProducts.length
              )
            }
            {' '}of {filteredProducts.length}
          </small>

          <nav>
            <ul className="pagination pagination-sm mb-0">
              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map(number => (
                <li
                  key={number}
                  className={`page-item ${
                    page === number ? 'active' : ''
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Products