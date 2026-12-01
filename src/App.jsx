// src/App.jsx
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { ProductCard } from "./components/ProductCard/ProductCard";
import { fetchProducts } from "./api/productsApi";
import { useCart } from "./context/CartContext";
import { CartPage } from "./pages/CartPage";

function App() {
  const [products, setProducts] = useState(new Array());
  const [searchQuery, setSearchQuery] = useState("");
  const { summary, addItem, increment, decrement, getItemQuantity } = useCart();

  useEffect(() => {
    fetchProducts(20).then(setProducts).catch(console.error);
  }, new Array());

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={summary.totalCount}
      />

      <main className="container" style={{ padding: "24px 16px" }}>
        <Routes>
          <Route
            path="/"
            element={
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                  gap: "20px",
                }}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={getItemQuantity(product.id)}
                    onAdd={addItem}
                    onIncrement={increment}
                    onDecrement={decrement}
                  />
                ))}
              </div>
            }
          />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
