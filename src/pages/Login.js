import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/Auth.css";

const Login = () => {
    const { login } = useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const res = await api.get(
                `/users?username=${username}&password=${password}`
            );
            if (res.data.length > 0) {
                const loggedUser = res.data[0];
                login(loggedUser);
                navigate("/");
            } else {
                alert("Sai tài khoản hoặc mật khẩu");
            }
        } catch (err) {
            console.error("Lỗi đăng nhập:", err);
        }
    };

    return (
        <div className="auth-form">
            <h2>Đăng nhập</h2>
            <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Tên đăng nhập"
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu"
            />
            <button onClick={handleLogin}>Đăng nhập</button>
        </div>
    );
};

export default Login;
