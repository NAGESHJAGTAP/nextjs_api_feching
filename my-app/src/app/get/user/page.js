"use client";

import React, { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  if (users.length === 0) return <p>Loading users...</p>;

  return (
    <div>
      <h1>Users</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
        {users.map((u) => (
          <div key={u.id} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
            <h2>{u.name.firstname} {u.name.lastname}</h2>
            <p><b>Username:</b> {u.username}</p>
            <p><b>Email:</b> {u.email}</p>
            <p>
              <b>Address:</b> {u.address.city}, {u.address.street}, {u.address.number}
            </p>
            <p><b>Phone:</b> {u.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
