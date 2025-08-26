import React, { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import api from "../services/api";
import "../styles/Profile.css";

const Profile = () => {
    const { user, login } = useContext(AuthContext);
    const [name, setName] = useState(user?.name || "");
    const [password, setPassword] = useState(user?.password || "");
    const [loading, setLoading] = useState(false);

    const handleUpdate = async () => {
        try {
            setLoading(true);
            const res = await api.put(`/users/${user.id}`, {
                ...user,
                name,
                password
            });
            const updated = res.data;
            login(updated);
            alert("Cập nhật thông tin thành công!");
        } catch (err) {
            console.error("Lỗi cập nhật:", err);
            alert("Cập nhật thất bại");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-container">
            <h2>Thông tin cá nhân</h2>
            <div className="profile-form">
                <input value={name} onChange={e=>setName(e.target.value)} placeholder="Tên" />
                <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mật khẩu" />
                <button onClick={handleUpdate} disabled={loading}>{loading ? "Đang lưu..." : "Cập nhật"}</button>
            </div>
        </div>
    );
};

export default Profile;
