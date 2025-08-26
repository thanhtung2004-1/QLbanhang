import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/Home.css";

const PAGE_SIZE = 6;

const Home = () => {
    const [products, setProducts] = useState([]);
    const [query, setQuery] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [page, setPage] = useState(1);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get("/products");
            setProducts(res.data || []);
        } catch (err) {
            console.error("Lỗi tải sản phẩm:", err);
        }
    };

    const filtered = products.filter(p => {
        const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
        const matchMin = !minPrice || p.price >= Number(minPrice);
        const matchMax = !maxPrice || p.price <= Number(maxPrice);
        return matchQuery && matchMin && matchMax;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const visible = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

    const addToCart = (product) => {
        const saved = JSON.parse(localStorage.getItem("cart")) || [];
        const idx = saved.findIndex(i => i.productId === product.id);
        if (idx >= 0) {
            saved[idx].quantity += 1;
        } else {
            saved.push({ productId: product.id, name: product.name, price: product.price, quantity: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(saved));
        alert("Đã thêm vào giỏ hàng");
    };

    return (
        <div className="home-container">
            <h2>Danh sách sản phẩm</h2>

            <div className="filters">
                <input placeholder="Tìm kiếm..." value={query} onChange={e=>{setQuery(e.target.value); setPage(1)}} />
                <input placeholder="Giá từ" type="number" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
                <input placeholder="Giá đến" type="number" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
                <button onClick={()=>{ setQuery(''); setMinPrice(''); setMaxPrice(''); setPage(1);}}>Reset</button>
            </div>

            <div className="product-grid">
                {visible.map(p => (
                    <div className="product-card" key={p.id}>
                        <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
                        <p>{p.description}</p>
                        <p><b>Giá:</b> {p.price.toLocaleString()} VND</p>
                        <p><b>Còn lại:</b> {p.stock}</p>

                        <div className="product-actions">
                            {user?.role === "admin" ? (
                                <>
                                    <Link to={`/admin/products`}>Quản lý</Link>
                                </>
                            ) : (
                                <button onClick={()=>addToCart(p)}>Thêm vào giỏ</button>
                            )}
                            {user?.role === "admin" && (
                                <>
                                    <Link to={`/admin/products`}>Sửa</Link>
                                    <button onClick={() => {
                                        if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
                                            api.delete(`/products/${p.id}`).then(()=>{
                                                alert("Xóa thành công");
                                                fetchProducts();
                                            }).catch(err=>console.error(err));
                                        }
                                    }}>Xóa</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="pagination">
                <button disabled={page<=1} onClick={()=>setPage(page-1)}>Trước</button>
                <span>Trang {page} / {totalPages}</span>
                <button disabled={page>=totalPages} onClick={()=>setPage(page+1)}>Sau</button>
            </div>
        </div>
    );
};

export default Home;
