// src/components/ProductCard/ProductCard.jsx
import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";
import { formatPrice, pluralizeReviews } from "../../utils/formatters";
import "./ProductCard.css";

export const ProductCard = ({
  product,
  quantity = 0,
  isFavorite = false,
  onToggleFavorite,
  onAdd,
  onIncrement,
  onDecrement,
}) => {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__image-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-card__image"
          loading="lazy"
        />

        <button
          type="button"
          className={`product-card__fav-btn ${isFavorite ? "active" : ""}`}
          title={isFavorite ? "Убрать из избранного" : "В избранное"}
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(product.id);
          }}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        {product.discount > 0 && (
          <span className="product-card__discount">-{product.discount}%</span>
        )}
      </Link>

      <div className="product-card__body">
        <div className="product-card__prices">
          <span className="product-card__price">
            {formatPrice(product.price)}
          </span>
          <span className="product-card__old-price">
            {formatPrice(product.oldPrice)}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card__title">
          <span className="product-card__brand">{product.brand}</span> /{" "}
          {product.title}
        </Link>

        <div className="product-card__meta">
          <span className="product-card__rating">
            <Star
              size={14}
              fill="var(--color-rating)"
              color="var(--color-rating)"
            />
            {product.rating}
          </span>
          <span>•</span>
          <span>{pluralizeReviews(product.reviewsCount)}</span>
        </div>

        {quantity === 0 ? (
          <button
            type="button"
            className="product-card__btn"
            onClick={() => onAdd(product)}
          >
            В корзину
          </button>
        ) : (
          <div className="product-card__counter">
            <button
              type="button"
              className="product-card__counter-btn"
              onClick={() => onDecrement(product.id)}
            >
              −
            </button>
            <span>{quantity} шт.</span>
            <button
              type="button"
              className="product-card__counter-btn"
              onClick={() => onIncrement(product.id)}
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
