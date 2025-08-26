import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/Navbar.css";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-link">Trang chủ</Link>

            {user ? (
                <>
                    {user.role === "admin" ? (
                        <>
                            <Link to="/admin/products" className="nav-link">Quản lý sản phẩm</Link>
                            <Link to="/admin/users" className="nav-link">Quản lý người dùng</Link> {/* <-- mới */}
                            <Link to="/orders" className="nav-link">Quản lý đơn hàng</Link>
                            <Link to="/profile" className="nav-link">Thông tin cá nhân</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/cart" className="nav-link">Giỏ hàng</Link>
                            <Link to="/orders" className="nav-link">Đơn hàng</Link>
                            <Link to="/profile" className="nav-link">Thông tin cá nhân</Link>
                        </>
                    )}
                    <button onClick={handleLogout} className="nav-button">Đăng xuất</button>
                </>
            ) : (
                <>
                    <Link to="/login" className="nav-link">Đăng nhập</Link>
                    <Link to="/register" className="nav-link">Đăng ký</Link>
                </>
            )}
        </nav>
    );
};

export default Navbar;
