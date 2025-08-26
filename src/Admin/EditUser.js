import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import AdminLayout from "../components/AdminLayout";

const EditUser = () => {
    const { id } = useParams();
    const [user, setUser] = useState({ username: "", name: "", email: "", role: "user", password: "" });
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get(`/users/${id}`);
                setUser(res.data);
            } catch (err) {
                console.error("Lỗi tải user:", err);
            }
        };
        load();
    }, [id]);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/users/${id}`, user);
            alert("Cập nhật thành công");
            navigate("/admin/users");
        } catch (err) {
            console.error("Lỗi cập nhật:", err);
            alert("Cập nhật thất bại");
        }
    };

    return (
        <AdminLayout title="Sửa người dùng">
            <div className="admin-container" style={{ padding: 20 }}>
                <h2>Sửa người dùng</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Username:</label>
                        <input name="username" value={user.username || ""} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Name:</label>
                        <input name="name" value={user.name || ""} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Email:</label>
                        <input name="email" value={user.email || ""} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Password:</label>
                        <input name="password" type="password" value={user.password || ""} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Role:</label>
                        <select name="role" value={user.role || "user"} onChange={handleChange}>
                            <option value="user">user</option>
                            <option value="admin">admin</option>
                        </select>
                    </div>
                    <button type="submit">Lưu</button>
                    <button type="button" onClick={() => navigate("/admin/users")}>Hủy</button>
                </form>
            </div>
        </AdminLayout>
    );
};

export default EditUser;
