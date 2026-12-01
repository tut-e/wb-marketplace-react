// src/App.jsx
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { CatalogPage } from "./pages/CatalogPage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { useCart } from "./context/CartContext";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const { summary, favorites } = useCart();

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={summary.totalCount}
        favoritesCount={favorites.length}
      />

      <main className="container" style={{ padding: "24px 16px" }}>
        <Routes>
          <Route path="/" element={<CatalogPage searchQuery={searchQuery} />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
