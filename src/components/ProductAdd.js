import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./ProductManager.css";

export default function ProductAdd() {
  const [newProduct, setNewProduct] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    description: "",
    stock_quantity: "",
    rating: "",
    image_url: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !newProduct.name ||
      !newProduct.brand ||
      !newProduct.category ||
      !newProduct.price
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await addDoc(collection(db, "products"), {
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock_quantity: parseInt(newProduct.stock_quantity || 0),
        created_at: serverTimestamp(),
      });
      navigate("/products");
    } catch (err) {
      console.error("Error adding product: ", err);
      alert("Error saving product. Try again.");
    }
  };

  return (
    <div className="container">
      <h1 className="title">➕ Add New Product</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={newProduct.brand}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={newProduct.category}
          onChange={handleChange}
          className="input"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={newProduct.price}
          onChange={handleChange}
          className="input"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={newProduct.description}
          onChange={handleChange}
          className="input"
        />
        <input
          type="number"
          name="stock_quantity"
          placeholder="Stock Quantity"
          value={newProduct.stock_quantity}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="rating"
          placeholder="Rating"
          value={newProduct.rating}
          onChange={handleChange}
          className="input"
        />
        <input
          type="text"
          name="image_url"
          placeholder="Image URL"
          value={newProduct.image_url}
          onChange={handleChange}
          className="input"
        />

        <button type="submit" className="button">
          Save Product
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
