// src/components/Header/Header.jsx
import { Link } from "react-router-dom";
import { Search, ShoppingBag, Heart, LayoutGrid } from "lucide-react";
import "./Header.css";

export const Header = ({
  searchQuery,
  onSearchChange,
  cartCount = 0,
  favoritesCount = 0,
}) => {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          wildberries
        </Link>

        <Link to="/" className="header__catalog-btn">
          <LayoutGrid size={20} />
          <span>Каталог</span>
        </Link>

        <div className="header__search">
          <input
            type="text"
            className="header__search-input"
            placeholder="Найти на Wildberries..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="header__search-icon" size={20} />
        </div>

        <nav className="header__actions">
          <Link to="/?favorites=true" className="header__action-btn">
            <Heart size={22} />
            {favoritesCount > 0 && (
              <span className="header__badge">{favoritesCount}</span>
            )}
            <span>Избранное</span>
          </Link>

          <Link to="/cart" className="header__action-btn">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="header__badge">{cartCount}</span>
            )}
            <span>Корзина</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};
