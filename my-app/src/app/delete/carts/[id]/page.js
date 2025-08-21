"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function CartDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    if (id) {
      fetch(`https://fakestoreapi.com/carts/${id}`)
        .then((res) => res.json())
        .then((data) => setCart(data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const deleteCart = () => {
    fetch(`https://fakestoreapi.com/carts/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((data) => {
        console.log("Deleted:", data);
        setDeleted(true);
        setCart(null);
      })
      .catch((err) => console.error(err));
  };

  if (deleted) return <p style={{ color: "red", textAlign: "center" }}>Cart has been deleted successfully!</p>;
  if (!cart) return <p>Loading cart details...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", border: "1px solid #ccc", padding: "20px", borderRadius: "8px" }}>
      <button onClick={() => router.back()} style={{ marginBottom: "15px", padding: "5px 10px" }}>← Back</button>
      <h1>Cart ID: {cart.id}</h1>
      <p><b>User ID:</b> {cart.userId}</p>
      <p><b>Date:</b> {new Date(cart.date).toLocaleDateString()}</p>
      
      <h2>Products:</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {cart.products.map((p, index) => (
          <div key={index} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "5px" }}>
            <p><b>Product ID:</b> {p.productId}</p>
            <p><b>Quantity:</b> {p.quantity}</p>
          </div>
        ))}
      </div>

      <button
        onClick={deleteCart}
        style={{
          marginTop: "20px",
          backgroundColor: "red",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Delete Cart
      </button>
    </div>
  );
}
