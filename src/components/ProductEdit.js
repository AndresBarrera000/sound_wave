import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductManager.css";

export default function ProductEdit() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      const productRef = doc(db, "products", id);
      const snapshot = await getDoc(productRef);
      if (snapshot.exists()) {
        setProduct(snapshot.data());
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const productRef = doc(db, "products", id);
    await updateDoc(productRef, {
      ...product,
      price: parseFloat(product.price),
      stock_quantity: parseInt(product.stock_quantity),
    });
    navigate(`/products/${id}`);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1 className="title">✏️ Edit Product</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="brand"
          value={product.brand}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="category"
          value={product.category}
          onChange={handleChange}
          className="input"
        />
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          className="input"
        />
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          className="input"
        />
        <input
          type="number"
          name="stock_quantity"
          value={product.stock_quantity}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="rating"
          value={product.rating}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="image_url"
          value={product.image_url}
          onChange={handleChange}
          className="input"
        />

        <button type="submit" className="button">
          Save Changes
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="button cancel-button"
        >
          Back
        </button>
      </form>
    </div>
  );
}
