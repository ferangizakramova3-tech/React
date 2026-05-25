import { NavLink, Outlet } from "react-router-dom";
import "./Admin.css";

function Admin() {
  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <div className="admin-logo">KIA Admin</div>

        <nav className="admin-nav">
          <NavLink to="/admin/page">Onpage</NavLink>
          <NavLink to="/admin/car">Cars</NavLink>
          <NavLink to="/admin/models">Models</NavLink>
          <NavLink to="/admin/test">Test Drayv</NavLink>
        </nav>
      </aside>

      <main className="admin-main">
        <div className="admin-top">
          <div>
            <h1>Admin Panel</h1>
            <p>Saytdagi ma'lumotlarni boshqarish</p>
          </div>
        </div>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Admin;