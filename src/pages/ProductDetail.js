import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error("Lỗi khi tải sản phẩm:", err);
            }
        };
        fetchProduct();
    }, [id]);

    const addToCart = () => {
        if (!product) return;

        let cart = [];
        try {
            cart = JSON.parse(localStorage.getItem("cart")) || [];
        } catch {
            cart = [];
        }

        const prodId = String(product.id);
        const idx = cart.findIndex(i => String(i.productId) === prodId);

        if (idx > -1) {
            cart[idx].quantity = (Number(cart[idx].quantity) || 0) + 1;
        } else {
            cart.push({
                productId: prodId,
                name: product.name,
                price: Number(product.price) || 0,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        window.dispatchEvent(new Event("storage"));

        alert("Đã thêm vào giỏ hàng!");
    };

    if (!product) return <p>Đang tải sản phẩm...</p>;

    return (
        <div style={{ padding: 20 }}>
            <h2>{product.name}</h2>
            <p>Giá: {Number(product.price).toLocaleString()} VND</p>
            <p>{product.description}</p>
            <button onClick={addToCart}>Thêm vào giỏ hàng</button>
        </div>
    );
};

export default ProductDetail;
