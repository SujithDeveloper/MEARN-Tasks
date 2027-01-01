import { useEffect, useMemo, useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material'
import { getAllOrdersAPI } from '../services/apiService'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import SearchBar from '../components/SearchBar'

const money = (amount) => {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`
}

function Orders() {

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('newest')
  const [selectedOrder, setSelectedOrder] = useState(null)

  // Fetch orders
  const fetchOrders = async () => {

    try {
      setLoading(true)
      setError('')
      const response = await getAllOrdersAPI()
      setOrders(response.data)

    } catch (error) {
      setError('Unable to load orders. Check JSON Server.')

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  // Search, filter and sort
  const filteredOrders = useMemo(() => {
    let data = orders.filter(order => {
      const matchesSearch =
        String(order.id).includes(search) ||
        order.customer.toLowerCase().includes(search.toLowerCase())

      const matchesStatus = status === 'All' || order.status === status
      return matchesSearch && matchesStatus
    })


    // Sort orders by date
    data.sort((a, b) => {

      if (sort === 'oldest') {

        return new Date(a.date) - new Date(b.date)

      }

      return new Date(b.date) - new Date(a.date)

    })


    return data

  }, [orders, search, status, sort])


  // Calculate total order amount
  const totalAmount = filteredOrders.reduce(

    (sum, order) => sum + Number(order.total || 0),

    0

  )


  if (loading) {

    return <Loading />

  }


  if (error) {

    return (

      <ErrorMessage

        message={error}

        onRetry={fetchOrders}

      />

    )

  }


  return (

    <>

      {/* Page Heading */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h1 className="page-title">

            Orders

          </h1>

          <p className="muted mb-0">

            Review and track customer orders

          </p>

        </div>

      </div>


      <div className="panel">


        {/* Search and Filters */}

        <div className="row g-2 mb-3">


          <div className="col-md-6">

            <SearchBar

              value={search}

              onChange={setSearch}

              placeholder="Search order ID or customer..."

            />

          </div>


          {/* Status Filter */}

          <div className="col-6 col-md-3">

            <select

              className="form-select"

              value={status}

              onChange={(e) => setStatus(e.target.value)}

            >

              <option value="All">All Status</option>

              <option value="Processing">Processing</option>

              <option value="Shipped">Shipped</option>

              <option value="Delivered">Delivered</option>

              <option value="Cancelled">Cancelled</option>

            </select>

          </div>


          {/* Date Sorting */}

          <div className="col-6 col-md-3">

            <select

              className="form-select"

              value={sort}

              onChange={(e) => setSort(e.target.value)}

            >

              <option value="newest">Date: Newest</option>

              <option value="oldest">Date: Oldest</option>

            </select>

          </div>

        </div>


        {/* Orders Table */}

        <div className="table-responsive">

          <table className="table align-middle">

            <thead>

              <tr>

                <th>Order ID</th>

                <th>Customer</th>

                <th>Date</th>

                <th>Status</th>

                <th>Items</th>

                <th>Total</th>

                <th>Action</th>

              </tr>

            </thead>


            <tbody>

              {filteredOrders.map(order => (

                <tr key={order.id}>

                  <td>

                    <strong>#{order.id}</strong>

                  </td>

                  <td>{order.customer}</td>

                  <td>{order.date}</td>


                  <td>

                    <span className={

                      `badge ${

                        order.status === 'Delivered'

                          ? 'text-bg-success'

                          : order.status === 'Cancelled'

                            ? 'text-bg-danger'

                            : order.status === 'Shipped'

                              ? 'text-bg-info'

                              : 'text-bg-warning'

                      }`

                    }>

                      {order.status}

                    </span>

                  </td>


                  <td>{order.items}</td>


                  <td className="fw-bold">

                    {money(order.total)}

                  </td>


                  <td>

                    <button

                      className="btn btn-sm btn-outline-primary"

                      onClick={() => setSelectedOrder(order)}

                    >

                      View

                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>


          {filteredOrders.length === 0 && (

            <div className="empty-state">

              No orders found.

            </div>

          )}

        </div>


        {/* Total Amount */}

        <div className="d-flex justify-content-end fw-bold mt-2">

          Total Order Amount:

          <span className="text-primary ms-2">

            {money(totalAmount)}

          </span>

        </div>


      </div>


      {/* Order Details Dialog */}

      <Dialog

        open={!!selectedOrder}

        onClose={() => setSelectedOrder(null)}

        fullWidth

        maxWidth="sm"

      >

        <DialogTitle>

          Order #{selectedOrder?.id} Details

        </DialogTitle>


        <DialogContent dividers>

          {selectedOrder && (

            <>

              <p>

                <strong>Customer:</strong> {selectedOrder.customer}

              </p>

              <p>

                <strong>Date:</strong> {selectedOrder.date}

              </p>

              <p>

                <strong>Status:</strong> {selectedOrder.status}

              </p>

              <p>

                <strong>Items:</strong> {selectedOrder.items}

              </p>

              <p>

                <strong>Total:</strong> {money(selectedOrder.total)}

              </p>


              <h6 className="fw-bold mt-3">

                Products in this Order

              </h6>


              {selectedOrder.products?.length ? (

                selectedOrder.products.map((item, index) => (

                  <div key={index}>

                    Product ID: {item.productId}

                    {' — '}

                    Quantity: {item.quantity}

                  </div>

                ))

              ) : (

                <p className="muted">

                  No product line-item details available.

                </p>

              )}

            </>

          )}

        </DialogContent>


        <DialogActions>

          <Button onClick={() => setSelectedOrder(null)}>

            Close

          </Button>

        </DialogActions>

      </Dialog>

    </>

  )

}

export default Orders