import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/Admin.css";
import AdminLayout from "../components/AdminLayout";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/AdminHome.css";

const ProductManager = () => {
    const { user } = useContext(AuthContext);
    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [editingId, setEditingId] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        if (id) {
            const load = async () => {
                try {
                    const res = await api.get(`/products/${id}`);
                    const p = res.data;
                    setName(p.name);
                    setDescription(p.description);
                    setPrice(p.price);
                    setStock(p.stock);
                    setEditingId(p.id);
                } catch (err) {
                    console.error(err);
                }
            };
            load();
        }
    }, [id]);

    const fetchProducts = async () => {
        try {
            const res = await api.get("/products");
            setProducts(res.data || []);
        } catch (err) {
            console.error("Lỗi tải sản phẩm:", err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newProduct = {
            name,
            description,
            price: Number(price),
            stock: Number(stock),
            createdBy: user.id,
            createdAt: new Date().toISOString(),
        };

        try {
            if (editingId) {
                await api.put(`/products/${editingId}`, { ...newProduct, id: editingId });
                alert("Cập nhật sản phẩm thành công!");
            } else {
                await api.post("/products", { ...newProduct, id: "p" + Date.now() });
                alert("Thêm sản phẩm thành công!");
            }
            setName("");
            setDescription("");
            setPrice("");
            setStock("");
            setEditingId(null);
            fetchProducts();
            navigate("/admin/products");
        } catch (err) {
            console.error("Lỗi thêm/cập nhật sản phẩm:", err);
        }
    };

    const handleEdit = (p) => {
        setName(p.name);
        setDescription(p.description);
        setPrice(p.price);
        setStock(p.stock);
        setEditingId(p.id);
        navigate(`/admin/products`);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
            try {
                await api.delete(`/products/${id}`);
                alert("Xóa thành công!");
                fetchProducts();
            } catch (err) {
                console.error("Lỗi xóa sản phẩm:", err);
            }
        }
    };

    const filteredProducts = products.filter((p) => {
        const matchName = p.name.toLowerCase().includes(search.toLowerCase());
        const matchMin = minPrice ? p.price >= Number(minPrice) : true;
        const matchMax = maxPrice ? p.price <= Number(maxPrice) : true;
        return matchName && matchMin && matchMax;
    });

    return (
        <AdminLayout title="Quản lý sản phẩm">
            <div className="admin-home">
                <h2>Danh sách sản phẩm</h2>
                <div className="filter-bar">
                    <input
                        type="text"
                        placeholder="Tìm kiếm..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Giá từ"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Giá đến"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            setSearch("");
                            setMinPrice("");
                            setMaxPrice("");
                        }}
                    >
                        Reset
                    </button>
                </div>

                <div className="product-card" style={{ marginBottom: "30px" }}>
                    <h3>{editingId ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h3>
                    <form onSubmit={handleSubmit} className="product-form" style={{ display: "grid", gap: "10px" }}>
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Tên sản phẩm"
                            required
                        />
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Mô tả"
                        />
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="Giá"
                            required
                        />
                        <input
                            type="number"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            placeholder="Số lượng"
                            required
                        />
                        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                            <button type="submit" className="edit-btn">
                                {editingId ? "Cập nhật" : "Thêm"}
                            </button>
                            {editingId && (
                                <button
                                    type="button"
                                    className="delete-btn"
                                    onClick={() => {
                                        setEditingId(null);
                                        setName("");
                                        setDescription("");
                                        setPrice("");
                                        setStock("");
                                    }}
                                >
                                    Hủy sửa
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="product-grid">
                    {filteredProducts.map((p) => (
                        <div key={p.id} className="product-card">
                            <h3>{p.name}</h3>
                            <p>{p.description}</p>
                            <p className="price">Giá: {p.price.toLocaleString()} VND</p>
                            <p>
                                <b>Còn lại:</b> {p.stock}
                            </p>
                            <div className="product-actions">
                                <a href={`/products/${p.id}`}>Quản lý</a>
                                <button className="edit-btn" onClick={() => handleEdit(p)}>
                                    Sửa
                                </button>
                                <button className="delete-btn" onClick={() => handleDelete(p.id)}>
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
};

export default ProductManager;
