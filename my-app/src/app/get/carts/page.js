"use client";

import React, { useEffect, useState } from "react";

export default function Carts() {
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/carts")
      .then((res) => res.json())
      .then((data) => setCarts(data))
      .catch((err) => console.error(err));
  }, []);

  if (carts.length === 0) return <p>Loading carts...</p>;

  return (
    <div>
      <h1>Carts</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
        {carts.map((cart) => (
          <div key={cart.id} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
            <h2>Cart ID: {cart.id}</h2>
            <p><b>User ID:</b> {cart.userId}</p>
            <p><b>Date:</b> {new Date(cart.date).toLocaleDateString()}</p>
            <h3>Products:</h3>
            <ul>
              {cart.products.map((p, index) => (
                <li key={index}>
                  Product ID: {p.productId}, Quantity: {p.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

