
import { useEffect, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductSection from "./components/ProductSection";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("nova-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [message, setMessage] = useState("");

  const productsRef = useRef(null);

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("nova-cart", JSON.stringify(cart));
  }, [cart]);

  // Hide toast message after 2.5 seconds
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [message]);

  // Scroll when category changes
  useEffect(() => {
    if (selectedCategory === "All") return;

    productsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, [selectedCategory]);

  // Add product to cart
  function addToCart(product) {
    setCart(previousCart => {
      const existing = previousCart.find(
        item => item.id === product.id
      );

      if (existing) {
        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setMessage(`${product.name} added to cart!`);
  }

  // Remove product from cart
  function removeFromCart(id) {
    setCart(previousCart =>
      previousCart.filter(item => item.id !== id)
    );
  }

  // Update product quantity
  function updateQuantity(id, amount) {
    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + amount)
            }
          : item
      )
    );
  }

  // Calculate total cart items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Show all products
  function showAllProducts() {
    setSelectedCategory("All");
    setSearch("");

    productsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  // Handle search and scroll
  function handleSearch(value) {
    setSearch(value);

    if (value.trim() !== "") {
      setTimeout(() => {
        productsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 100);
    }
  }

  return (
    <>
      <Navbar
        cartCount={cartCount}
        search={search}
        setSearch={handleSearch}
      />

      {message && (
        <div className="toast-message">
          ✓ {message}
        </div>
      )}

      <main>
        <Hero />

        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onShowAll={showAllProducts}
        />

        <div ref={productsRef} id="products">
          <ProductSection
            onAddToCart={addToCart}
            search={search}
            selectedCategory={selectedCategory}
          />
        </div>

        <Cart
          cart={cart}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
