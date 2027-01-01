import { NavLink } from 'react-router-dom'
import { MdDashboard, MdInventory2, MdShoppingBag } from 'react-icons/md'

function Navbar() {

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid px-4">
        <NavLink className="navbar-brand" to="/">
          Store<span className="text-info">Desk</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse"
          id="mainNav"
        >
          <div className="navbar-nav ms-auto gap-lg-3">
            <NavLink end to="/" className="nav-link">
              <MdDashboard className="me-1" />
              Dashboard
            </NavLink>
            <NavLink to="/products" className="nav-link">
              <MdInventory2 className="me-1" />
              Products
            </NavLink>
            <NavLink to="/orders" className="nav-link">
              <MdShoppingBag className="me-1" />
              Orders
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar