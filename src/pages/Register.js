import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Auth.css";

const Register = () => {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            const newUser = {
                id: "u" + Date.now(),
                name,
                username,
                password,
                role: "user",
            };
            await api.post("/users", newUser);
            alert("Đăng ký thành công!");
            navigate("/login");
        } catch (err) {
            console.error("Lỗi đăng ký:", err);
        }
    };

    return (
        <div className="auth-form">
            <h2>Đăng ký</h2>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tên"
            />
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
            <button onClick={handleRegister}>Đăng ký</button>
        </div>
    );
};

export default Register;
