import React, { useState, useEffect } from "react";
import "./App.css";

// 📦 Products Data
const productsData = [
  {
    id: 1,
    name: "Shoes",
    price: 2000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 2,
    name: "Watch",
    price: 1500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id: 3,
    name: "Bag",
    price: 1200,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7"
  }
];

// 🧩 Product Card Component
const ProductCard = ({ item, addToCart }) => (
  <div className="card">
    <img src={item.image} alt={item.name} />
    <h3>{item.name}</h3>
    <p>₹{item.price}</p>
    <button onClick={() => addToCart(item)}>Add to Cart</button>
  </div>
);

// 🧾 Cart Item Component
const CartItem = ({ item, increaseQty, decreaseQty, removeItem }) => (
  <div className="cart-item">
    <p>{item.name} - ₹{item.price}</p>

    <div className="qty">
      <button onClick={() => decreaseQty(item.id)}>-</button>
      <span>{item.qty}</span>
      <button onClick={() => increaseQty(item.id)}>+</button>
    </div>

    <button className="remove" onClick={() => removeItem(item.id)}>
      Remove
    </button>
  </div>
);

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  // 🛒 Add to Cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // ➕ Increase
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // ➖ Decrease
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // ❌ Remove
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // 💾 Local Storage Save
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // 🔄 Load Cart
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart"));
    if (data) setCart(data);
  }, []);

  // 🔍 Search
  let filteredProducts = productsData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🔃 Sort
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // 💰 Total
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container">
      <h1 className="title">🛒 Multi E-Commerce App</h1>

      {/* Banner */}
      <img
        className="banner"
        src="https://images.unsplash.com/photo-1607083206968-13611e3d76db"
        alt="banner"
      />

      {/* Search + Sort */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      {/* Products */}
      <div className="products">
        {filteredProducts.map((item) => (
          <ProductCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>

      {/* Cart */}
      <div className="cart">
        <h2>🧾 Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          ))
        )}

        <h3>Total: ₹{total}</h3>
      </div>
    </div>  );
}

export default App;