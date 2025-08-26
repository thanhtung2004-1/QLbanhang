import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/Orders.css";

const Orders = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                if (!user) return;
                if (user.role === "admin") {
                    const res = await api.get("/orders");
                    setOrders(res.data);
                } else {
                    const res = await api.get("/orders?userId=" + user.id);
                    setOrders(res.data);
                }
            } catch (err) {
                console.error("Lỗi tải đơn hàng:", err);
            }
        };
        fetchOrders();
    }, [user]);

    const updateStatus = async (orderId, status) => {
        try {
            const res = await api.get(`/orders/${orderId}`);
            const order = res.data;
            order.status = status;
            await api.put(`/orders/${orderId}`, order);
            setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container">
            <h2>Đơn hàng</h2>
            <table className="orders-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Người đặt</th>
                    <th>Sản phẩm</th>
                    <th>Trạng thái</th>
                    <th>Ngày đặt</th>
                    {user?.role === "admin" && <th>Hành động</th>}
                </tr>
                </thead>
                <tbody>
                {orders.map(o => (
                    <tr key={o.id}>
                        <td>{o.id}</td>
                        <td>{o.userId}</td>
                        <td>
                            {o.items && o.items.map((it, idx) => (
                                <div key={idx}>{it.name} x {it.quantity}</div>
                            ))}
                        </td>
                        <td>{o.status}</td>
                        <td>{new Date(o.createdAt).toLocaleString()}</td>
                        {user?.role === "admin" && (
                            <td>
                                <button onClick={()=>updateStatus(o.id,"processing")}>Processing</button>
                                <button onClick={()=>updateStatus(o.id,"completed")}>Completed</button>
                            </td>
                        )}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default Orders;
