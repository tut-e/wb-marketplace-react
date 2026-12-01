// src/pages/CatalogPage.jsx
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/productsApi";
import { useCart } from "../context/CartContext";
import { useDebounce } from "../hooks/useDebounce";
import { ProductCard } from "../components/ProductCard/ProductCard";
import { ProductSkeleton } from "../components/Skeleton/ProductSkeleton";
import "./CatalogPage.css";

export const CatalogPage = ({ searchQuery }) => {
  const [products, setProducts] = useState(new Array());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const {
    addItem,
    increment,
    decrement,
    getItemQuantity,
    toggleFavorite,
    isFavorite,
  } = useCart();

  const selectedCategory = searchParams.get("category") || "all";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const onlyHighRating = searchParams.get("rating") === "4.5";
  const onlyFavorites = searchParams.get("favorites") === "true";
  const sortBy = searchParams.get("sort") || "popular";

  const debouncedSearch = useDebounce(searchQuery, 350);

  useEffect(() => {
    setIsLoading(true);
    fetchProducts(100)
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, new Array());

  const updateParam = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === "all" || value === "popular") {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams);
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const categories = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      if (!map.has(p.categorySlug)) {
        map.set(p.categorySlug, p.categoryName);
      }
    });
    return Array.from(map.entries());
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return products
      .filter((product) => {
        if (onlyFavorites && !isFavorite(product.id)) {
          return false;
        }
        if (query) {
          const matchTitle = product.title.toLowerCase().includes(query);
          const matchBrand = product.brand.toLowerCase().includes(query);
          if (!matchTitle && !matchBrand) return false;
        }
        if (
          selectedCategory !== "all" &&
          product.categorySlug !== selectedCategory
        ) {
          return false;
        }
        if (minPrice && product.price < Number(minPrice)) {
          return false;
        }
        if (maxPrice && product.price > Number(maxPrice)) {
          return false;
        }
        if (onlyHighRating && product.rating < 4.5) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price_asc":
            return a.price - b.price;
          case "price_desc":
            return b.price - a.price;
          case "discount":
            return b.discount - a.discount;
          case "rating":
            return b.rating - a.rating;
          default:
            return a.id - b.id;
        }
      });
  }, [
    products,
    debouncedSearch,
    selectedCategory,
    minPrice,
    maxPrice,
    onlyHighRating,
    onlyFavorites,
    isFavorite,
    sortBy,
  ]);

  if (error) {
    return (
      <div className="catalog-empty">
        <h3>Ошибка загрузки: {error}</h3>
        <button
          type="button"
          className="product-card__btn"
          style={{ maxWidth: "200px", marginTop: "16px" }}
          onClick={() => window.location.reload()}
        >
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className="catalog-layout">
      <aside className="filters-panel">
        <div className="filters-group">
          <h3 className="filters-group__title">Подборки</h3>
          <label className="filters-option">
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(e) =>
                updateParam("favorites", e.target.checked ? "true" : "")
              }
            />
            <span>Только избранное</span>
          </label>
        </div>

        <div className="filters-group">
          <h3 className="filters-group__title">Цена, ₽</h3>
          <div className="filters-prices">
            <input
              type="number"
              className="filters-price-input"
              placeholder="От"
              value={minPrice}
              onChange={(e) => updateParam("minPrice", e.target.value)}
            />
            <input
              type="number"
              className="filters-price-input"
              placeholder="До"
              value={maxPrice}
              onChange={(e) => updateParam("maxPrice", e.target.value)}
            />
          </div>
        </div>

        <div className="filters-group">
          <h3 className="filters-group__title">Рейтинг</h3>
          <label className="filters-option">
            <input
              type="checkbox"
              checked={onlyHighRating}
              onChange={(e) =>
                updateParam("rating", e.target.checked ? "4.5" : "")
              }
            />
            <span>От 4.5 ★ и выше</span>
          </label>
        </div>

        <div className="filters-group">
          <h3 className="filters-group__title">Категория</h3>
          <div className="filters-categories">
            <label className="filters-option">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === "all"}
                onChange={() => updateParam("category", "all")}
              />
              <span>Все товары</span>
            </label>

            {categories.map(([slug, name]) => (
              <label key={slug} className="filters-option">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === slug}
                  onChange={() => updateParam("category", slug)}
                />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="filters-reset-btn"
          onClick={resetFilters}
        >
          Сбросить фильтры
        </button>
      </aside>

      <div>
        <div className="catalog-toolbar">
          <span className="catalog-toolbar__count">
            Найдено товаров: <strong>{filteredProducts.length}</strong>
          </span>

          <div className="catalog-sort">
            <span>Сортировать:</span>
            <select
              className="catalog-sort__select"
              value={sortBy}
              onChange={(e) => updateParam("sort", e.target.value)}
            >
              <option value="popular">По популярности</option>
              <option value="price_asc">Сначала дешевле</option>
              <option value="price_desc">Сначала дороже</option>
              <option value="discount">По размеру скидки</option>
              <option value="rating">По высокому рейтингу</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="catalog-grid">
            {Array.from({ length: 12 }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="catalog-empty">
            <h3>Ничего не найдено</h3>
            <p style={{ color: "var(--text-secondary)", margin: "8px 0 16px" }}>
              Попробуйте изменить параметры поиска или сбросить фильтры
            </p>
            <button
              type="button"
              className="filters-reset-btn"
              style={{ maxWidth: "200px" }}
              onClick={resetFilters}
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="catalog-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={getItemQuantity(product.id)}
                isFavorite={isFavorite(product.id)}
                onToggleFavorite={toggleFavorite}
                onAdd={addItem}
                onIncrement={increment}
                onDecrement={decrement}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
