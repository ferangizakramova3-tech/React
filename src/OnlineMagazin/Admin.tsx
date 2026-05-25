import { Link, Outlet } from "react-router-dom"
import "./Admin.css"

function Admin() {
  return (
    <div className="admin">
      <div className="sidebar">
        <div className="logo">Online Magazin</div>

        <Link to="categories">
          <button>Categories</button>
        </Link>

        <Link to="products">
          <button>Products</button>
        </Link>

        <Link to="basket">
          <button>Basket</button>
        </Link>
      </div>

      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  )
}

export default Admin


