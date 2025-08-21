"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => setProduct(data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  if (!product) return <p>Loading product...</p>;

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", maxWidth: "400px" }}>
      <img src={product.image} alt={product.title} width="200" />
      <h1>{product.title}</h1>
      <h2>${product.price}</h2>
      <p>{product.description}</p>
      <p><b>Category:</b> {product.category}</p>
      <p><b>Rating:</b> {product.rating.rate} ⭐ ({product.rating.count} reviews)</p>
      <button>Add to Cart</button>
    </div>
  );
}
