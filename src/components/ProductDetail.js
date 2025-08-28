import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./ProductManager.css";

export default function ProductDetail() {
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

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1 className="title">{product.name}</h1>
      <img
        src={product.image_url}
        alt={product.name}
        style={{ maxWidth: "300px", borderRadius: "8px", marginBottom: "20px" }}
      />
      <p>
        <strong>Brand:</strong> {product.brand}
      </p>
      <p>
        <strong>Category:</strong> {product.category}
      </p>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
      <p>
        <strong>Description:</strong> {product.description}
      </p>
      <p>
        <strong>Stock:</strong> {product.stock_quantity}
      </p>
      <p>
        <strong>Rating:</strong> {product.rating}
      </p>

      <Link to={`/products/${id}/edit`} className="button">
        Edit Product
      </Link>
      <button onClick={() => navigate(-1)} className="button cancel-button">
        Back
      </button>
    </div>
  );
}
