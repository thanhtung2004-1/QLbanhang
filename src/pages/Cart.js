import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/Cart.css";


const Cart = () => {
    const { user } = useContext(AuthContext);
    const [cart, setCart] = useState([]);


    useEffect(() => {
        loadCartFromStorage();


        const handleStorageChange = () => loadCartFromStorage();
        window.addEventListener("storage", handleStorageChange);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    const loadCartFromStorage = () => {
        try {
            const raw = localStorage.getItem("cart");
            const parsed = raw ? JSON.parse(raw) : [];
            const normalized = (parsed || []).map(it => ({
                productId: String(it.productId ?? it.id ?? it.product?.id ?? ""),
                name: it.name ?? it.productName ?? (it.product?.name) ?? "",
                price: Number(it.price ?? it.product?.price ?? 0),
                quantity: Number(it.quantity ?? it.qty ?? 1)
            })).filter(it => it.productId);

            console.log("Loaded cart:", normalized); // debug
            setCart(normalized);
        } catch (err) {
            console.error("Lỗi khi đọc giỏ hàng từ localStorage:", err);
            setCart([]);
        }
    };

    const saveCart = (newCart) => {
        setCart(newCart);
        try {
            localStorage.setItem("cart", JSON.stringify(newCart));
        } catch (err) {
            console.error("Lỗi lưu cart:", err);
        }
    };

    const updateQuantity = (productId, quantity) => {
        const newCart = cart.map(item =>
            String(item.productId) === String(productId)
                ? { ...item, quantity: Math.max(1, Number(quantity)) }
                : item
        );
        saveCart(newCart);
    };

    const removeItem = (productId) => {
        const newCart = cart.filter(item => String(item.productId) !== String(productId));
        saveCart(newCart);
    };

    const handleCheckout = async () => {
        if (!user) {
            alert("Bạn cần đăng nhập để thanh toán.");
            return;
        }
        if (cart.length === 0) {
            alert("Giỏ hàng trống!");
            return;
        }

        const newOrder = {
            id: "o" + Date.now(),
            userId: user.id,
            items: cart,
            status: "pending",
            createdAt: new Date().toISOString()
        };

        try {
            await api.post("/orders", newOrder);
            alert("Đặt hàng thành công!");
            saveCart([]);
        } catch (err) {
            console.error("Lỗi khi tạo đơn hàng:", err);
            alert("Đặt hàng thất bại, thử lại sau.");
        }
    };

    return (
        <div className="cart-container" style={{ padding: 20 }}>
            <h2>Giỏ hàng</h2>
            {cart.length === 0 ? (
                <p>Giỏ hàng của bạn đang trống.</p>
            ) : (
                <>
                    <table className="cart-table" style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                        <tr>
                            <th>Sản phẩm</th>
                            <th>Số lượng</th>
                            <th>Giá</th>
                            <th>Tổng</th>
                            <th>Hành động</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cart.map((item) => (
                            <tr key={item.productId}>
                                <td>{item.name}</td>
                                <td>
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.productId, e.target.value)}
                                    />
                                </td>
                                <td>{Number(item.price).toLocaleString()} VND</td>
                                <td>{(item.price * item.quantity).toLocaleString()} VND</td>
                                <td>
                                    <button onClick={() => removeItem(item.productId)}>Xóa</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <h3>
                        Tổng cộng:{" "}
                        {cart.reduce((sum, i) => sum + i.price * i.quantity, 0).toLocaleString()} VND
                    </h3>
                    <button onClick={handleCheckout}>Thanh toán</button>
                </>
            )}
        </div>
    );
};

export default Cart;
