import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import "./ProductManager.css";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "" });
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;

    if (editMode) {
      const productRef = doc(db, "products", currentId);
      await updateDoc(productRef, {
        name: newProduct.name,
        price: parseFloat(newProduct.price),
      });
      setEditMode(false);
      setCurrentId(null);
    } else {
      await addDoc(collection(db, "products"), {
        name: newProduct.name,
        price: parseFloat(newProduct.price),
      });
    }

    setNewProduct({ name: "", price: "" });
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  const startEdit = (product) => {
    setNewProduct({ name: product.name, price: product.price });
    setEditMode(true);
    setCurrentId(product.id);
  };

  return (
    <div className="container">
      <h1 className="title">🎧 Product Manager</h1>

      <form onSubmit={handleSubmit} className="form">
        <h2 className="form-title">
          {editMode ? "Edit Product" : "Add New Product"}
        </h2>
        <input
          type="text"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
          className="input"
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
          className="input"
        />
        <button type="submit" className="button">
          {editMode ? "Update Product" : "Add Product"}
        </button>
        {editMode && (
          <button
            type="button"
            onClick={() => {
              setEditMode(false);
              setNewProduct({ name: "", price: "" });
            }}
            className="button cancel-button"
          >
            Cancel
          </button>
        )}
      </form>

      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product">
            <div>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </div>
            <div className="button-group">
              <button
                onClick={() => startEdit(product)}
                className="edit-button"
              >
                Edit
              </button>
              <button
                onClick={() => deleteProduct(product.id)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
