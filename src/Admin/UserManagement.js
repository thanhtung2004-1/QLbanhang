import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get("/users");
            setUsers(res.data || []);
        } catch (err) {
            console.error("Lỗi tải người dùng:", err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
            try {
                await api.delete(`/users/${id}`);
                fetchUsers();
            } catch (err) {
                console.error("Lỗi xóa:", err);
            }
        }
    };

    const handleEdit = (id) => {
        navigate(`/admin/users/edit/${id}`);
    };

    const handleRoleChange = async (id, newRole) => {
        try {
            const res = await api.patch(`/users/${id}`, { role: newRole });
            setUsers(users.map(u => (u.id === id ? res.data : u)));
        } catch (err) {
            console.error("Lỗi cập nhật role:", err);
        }
    };

    const filteredUsers = users.filter(
        (u) =>
            u.username?.toLowerCase().includes(search.toLowerCase()) ||
            (u.email || "").toLowerCase().includes(search.toLowerCase()) ||
            (u.name || "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout title="Quản lý người dùng">
            <div className="admin-container" style={{ padding: "20px" }}>
                <h2>Quản lý người dùng</h2>
                <input
                    type="text"
                    placeholder="Tìm kiếm theo username/name/email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: "5px", marginBottom: "10px" }}
                />
                <table border="1" cellPadding="10" style={{ width: "100%" }}>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Hành động</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredUsers.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.username}</td>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>
                                <select value={u.role} onChange={(e)=>handleRoleChange(u.id, e.target.value)}>
                                    <option value="user">user</option>
                                    <option value="admin">admin</option>
                                </select>
                            </td>
                            <td>
                                <button onClick={() => handleEdit(u.id)}>Sửa</button>
                                <button onClick={() => handleDelete(u.id)}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default UserManagement;
