
# 🛍️ FakeStore API Next.js Project

A **Next.js (App Router)** project that demonstrates how to interact with the [FakeStore API](https://fakestoreapi.com/).  
It covers fetching products, fetching a single product by ID, working with carts, deleting carts, and displaying users — all with clean UI components.

---

## 📖 Table of Contents
- [🚀 Features](#-features)
- [📂 Project Structure](#-project-structure)
- [⚙️ Installation](#️-installation)
- [▶️ Usage](#️-usage)
  - [1. Products Page](#1-products-page)
  - [2. Product Details Page](#2-product-details-page)
  - [3. Carts Page](#3-carts-page)
  - [4. Cart Details + Delete Cart](#4-cart-details--delete-cart)
  - [5. Users Page](#5-users-page)
- [📌 API Reference](#-api-reference)
- [🛠️ Technologies Used](#️-technologies-used)
- [📸 Output Example](#-output-example)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)

---

## 🚀 Features
- Fetch and display all **products**.
- View **product details** by dynamic route (`/products/[id]`).
- Fetch and display all **carts**.
- View **cart details** by ID.
- Delete a cart with `DELETE` request.
- Fetch and display **users**.
- Responsive UI built with **React + TailwindCSS**.

---

## 📂 Project Structure
```

fakestore-nextjs/
│── app/
│   ├── products/
│   │   ├── page.js         # Products list
│   │   └── \[id]/page.js    # Product details
│   ├── carts/
│   │   ├── page.js         # Carts list
│   │   └── \[id]/page.js    # Cart details + delete
│   ├── users/
│   │   └── page.js         # Users list
│── package.json
│── README.md

````

---

## ⚙️ Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/fakestore-nextjs.git
````

2. Navigate into the project folder:

   ```bash
   cd fakestore-nextjs
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open in browser:

   ```
   http://localhost:3000
   ```

---

## ▶️ Usage

### 1. Products Page

Displays all products with title, price, and image.

```jsx
fetch("https://fakestoreapi.com/products")
```

### 2. Product Details Page

Dynamic route: `/products/[id]`
Shows product title, price, description, and image.

```jsx
fetch(`https://fakestoreapi.com/products/${id}`)
```

### 3. Carts Page

Displays list of all carts with IDs and user IDs.

```jsx
fetch("https://fakestoreapi.com/carts")
```

### 4. Cart Details + Delete Cart

Dynamic route: `/carts/[id]`
Shows cart details and allows deletion.

```jsx
fetch(`https://fakestoreapi.com/carts/${id}`, { method: "DELETE" })
```

### 5. Users Page

Fetches and lists all users (first name, last name, email).

```jsx
fetch("https://fakestoreapi.com/users")
```

---

## 📌 API Reference

* **Base URL:** [https://fakestoreapi.com](https://fakestoreapi.com)
* Endpoints:

  * `/products` → Get all products
  * `/products/:id` → Get product by ID
  * `/carts` → Get all carts
  * `/carts/:id` → Get cart by ID
  * `/carts/:id` (DELETE) → Delete a cart
  * `/users` → Get all users

---

## 🛠️ Technologies Used

* **Next.js 13+ (App Router)**
* **React**
* **JavaScript (ES6)**
* **TailwindCSS** (for UI)
* **FakeStore API**

---

## 📸 Output Example

**Product Example Response**

```json
{
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  "price": 109.95,
  "description": "Your perfect pack for everyday use and walks in the forest.",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
}
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to fork the repo and submit a pull request.

---




