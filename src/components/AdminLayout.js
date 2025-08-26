import React, { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/AdminLayout.css";

const AdminLayout = ({ title = "Bảng điều khiển", children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className={`admin-layout ${collapsed ? "collapsed" : ""}`}>
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <button
            className="collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
            title={collapsed ? "Mở menu" : "Thu gọn"}
          >
            ☰
          </button>
          <Link to="/" className="brand">Sales<span>Admin</span></Link>
        </div>

        <nav className="sidebar-nav">
          <Link to="/admin/products" className={isActive("/admin/products") ? "active" : ""}>
            🛒 Sản phẩm
          </Link>
          <Link to="/admin/users" className={isActive("/admin/users") ? "active" : ""}>
            👥 Người dùng
          </Link>
          <Link to="/admin/orders" className={isActive("/admin/orders") ? "active" : ""}>
            📦 Đơn hàng
          </Link>
          <div className="sidebar-sep" />
          <Link to="/profile" className={isActive("/profile") ? "active" : ""}>👤 Hồ sơ</Link>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>🏠 Trang chủ</Link>
        </nav>

        <div className="sidebar-footer">
          {user && <div className="whoami">Xin chào, <b>{user.name || user.username || "Admin"}</b></div>}
          <button className="logout-btn" onClick={handleLogout}>Đăng xuất</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h1>{title}</h1>
        </header>
        <div className="admin-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
