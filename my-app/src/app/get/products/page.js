"use client";

import React, { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Products</h1>
      {products.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        <div>
          {products.map((p) => (
            <div key={p.id} style={{border: "1px solid #ccc", margin: "10px", padding: "10px"}}>
              <img src={p.image} alt={p.title} width="100" />
              <h2>{p.title}</h2>
              <p><b>Price:</b> ${p.price}</p>
              <p>{p.description.substring(0, 100)}...</p>
              <button>View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

