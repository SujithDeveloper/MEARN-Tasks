import { useEffect, useMemo, useState } from 'react'
import { MdInventory2, MdShoppingBag, MdCurrencyRupee, MdWarning } from 'react-icons/md'

import { getAllProductsAPI, getAllOrdersAPI } from '../services/apiService'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

const money = (amount) => {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`
}

function Dashboard() {

  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch products and orders
  const loadDashboard = async () => {

    try {
      setLoading(true)
      setError('')

      const [productResponse, orderResponse] = await Promise.all([
        getAllProductsAPI(),
        getAllOrdersAPI()
      ])
      setProducts(productResponse.data)
      setOrders(orderResponse.data)

    } catch (error) {
      setError(
        'Unable to load dashboard. Check whether JSON Server is running.'
      )
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    loadDashboard()
  }, [])

  // Calculate dashboard statistics
  const statistics = useMemo(() => {

    // Calculate revenue excluding cancelled orders
    const revenue = orders.filter(order => order.status !== 'Cancelled').reduce((sum, order) => sum + Number(order.total || 0), 0)

    // Count out-of-stock products
    const outOfStock = products.filter(product => Number(product.stock) === 0).length


    // Calculate product-wise sales
    const sales = {}

    orders.filter(order => order.status !== 'Cancelled').forEach(order => {
        (order.products || []).forEach(item => {
          sales[item.productId] =
            (sales[item.productId] || 0) +
            Number(item.quantity || 0)
        })
    })

    // Find top 5 products
    const topProducts = products.map(product => ({...product, sold: sales[product.id] || 0 }))
      .sort((a, b) => b.sold - a.sold).slice(0, 5)
    return {
      revenue,
      outOfStock,
      topProducts
    }
  }, [products, orders])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={loadDashboard}
      />
    )
  }

  // Dashboard cards
  const cards = [
    {
      label: 'Total Products',
      value: products.length,
      icon: <MdInventory2 />
    },
    {
      label: 'Total Orders',
      value: orders.length,
      icon: <MdShoppingBag />
    },
    {
      label: 'Total Revenue',
      value: money(statistics.revenue),
      icon: <MdCurrencyRupee />
    },
    {
      label: 'Out of Stock',
      value: statistics.outOfStock,
      icon: <MdWarning />
    }
  ]

  const maxSales = Math.max(
    1,
    ...statistics.topProducts.map(product => product.sold)
  )
  return (
    <>
      <div className="mb-4">
        <h1 className="page-title">
          Dashboard
        </h1>
        <p className="muted">
          Overview of your store performance
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="row g-3 mb-4">
        {cards.map((card) => (
          <div
            className="col-6 col-xl-3"
            key={card.label}
          >
            <div className="stat-card">
              <div className="d-flex justify-content-between">
                <span className="stat-label">
                  {card.label}
                </span>
                <span className="stat-icon">
                  {card.icon}
                </span>
              </div>
              <div className="stat-value">
                {card.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Top Selling Products Chart */}
      <div className="panel">
        <h5 className="fw-bold mb-1">
          Top 5 Products by Sales
        </h5>
        <p className="muted mb-4">
          Product sales based on order quantities
        </p>

        {statistics.topProducts.length === 0 ||
          statistics.topProducts.every(product => product.sold === 0)
          ? (
            <div className="empty-state">
              No product sales data available.
            </div>
          )
          : (
            statistics.topProducts.map(product => (
              <div
                className="mb-3"
                key={product.id}
              >
                <div className="d-flex justify-content-between mb-1">
                  <span className="fw-semibold">
                    {product.name}
                  </span>
                  <span className="muted">
                    {product.sold} sold
                  </span>
                </div>
                <div className="chart-bar">
                  <span
                    style={{
                      width: `${product.sold / maxSales * 100}%`
                    }}
                  />
                </div>
              </div>
            ))
          )}
      </div>
    </>
  )
}

export default Dashboard