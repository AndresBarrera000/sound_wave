import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import "./ProductManager.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const querySnapshot = await getDocs(collection(db, "products"));
    const data = querySnapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter(
    (p) =>
      (p.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.category || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">🎸 Product List</h1>

      <input
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input"
      />

      <button
        onClick={() => navigate("/products/add")}
        className="button"
        style={{ marginBottom: "20px" }}
      >
        ➕ Add New Product
      </button>

      <div className="product-list">
        {filtered.map((product) => (
          <div key={product.id} className="product">
            <div>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price}</p>
            </div>
            <Link to={`/products/${product.id}`} className="button">
              View Detail
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
