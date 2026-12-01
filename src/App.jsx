// src/App.jsx
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { ProductCard } from "./components/ProductCard/ProductCard";
import { fetchProducts } from "./api/productsApi";

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchProducts(20).then(setProducts).catch(console.error);
  }, []);

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={0}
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
                    quantity={0}
                    onAdd={() => {}}
                    onIncrement={() => {}}
                    onDecrement={() => {}}
                  />
                ))}
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
