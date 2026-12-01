// src/pages/ProductPage.jsx
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star } from "lucide-react";
import { fetchProductById } from "../api/productsApi";
import { useCart } from "../context/CartContext";
import { formatPrice, pluralizeReviews } from "../utils/formatters";
import "./ProductPage.css";

export const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addItem, increment, decrement, getItemQuantity } = useCart();

  useEffect(() => {
    setIsLoading(true);
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setActiveImage(data.images[0] || data.thumbnail);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) {
    return (
      <p style={{ padding: "40px 0", textAlign: "center" }}>
        Загрузка товара...
      </p>
    );
  }

  if (error || !product) {
    return (
      <div className="cart-card cart-empty">
        <h2>{error || "Товар не найден"}</h2>
        <Link to="/" className="cart-empty__btn" style={{ marginTop: "16px" }}>
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const quantity = getItemQuantity(product.id);

  return (
    <section>
      <Link to="/" className="product-page__back">
        <ArrowLeft size={18} />
        <span>Назад в каталог</span>
      </Link>

      <div className="product-detail">
        {/* Левая часть: галерея */}
        <div className="product-gallery">
          {product.images.length > 1 && (
            <div className="product-gallery__thumbs">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  className={`product-gallery__thumb ${
                    activeImage === img ? "active" : ""
                  }`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt={`${product.title} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}

          <div className="product-gallery__main">
            <img src={activeImage} alt={product.title} />
            {product.discount > 0 && (
              <span className="product-card__discount">
                -{product.discount}%
              </span>
            )}
          </div>
        </div>

        {/* Правая часть: описание и покупка */}
        <div className="product-info">
          <span className="product-info__brand">{product.brand}</span>
          <h1 className="product-info__title">{product.title}</h1>

          <div className="product-info__meta">
            <span className="product-info__rating">
              <Star
                size={16}
                fill="var(--color-rating)"
                color="var(--color-rating)"
              />
              {product.rating}
            </span>
            <span>•</span>
            <span>{pluralizeReviews(product.reviewsCount)}</span>
            <span>•</span>
            <span>Категория: {product.categoryName}</span>
          </div>

          <div className="product-info__buy-box">
            <div className="product-info__prices">
              <span className="product-info__price">
                {formatPrice(product.price)}
              </span>
              <span className="product-info__old-price">
                {formatPrice(product.oldPrice)}
              </span>
            </div>

            <div className="product-info__actions">
              {quantity === 0 ? (
                <button
                  type="button"
                  className="product-card__btn"
                  style={{ height: "46px", fontSize: "16px" }}
                  onClick={() => addItem(product)}
                >
                  Добавить в корзину
                </button>
              ) : (
                <div
                  className="product-card__counter"
                  style={{ width: "100%", height: "46px" }}
                >
                  <button
                    type="button"
                    className="product-card__counter-btn"
                    onClick={() => decrement(product.id)}
                  >
                    −
                  </button>
                  <span>В корзине: {quantity} шт.</span>
                  <button
                    type="button"
                    className="product-card__counter-btn"
                    onClick={() => increment(product.id)}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>

          <h3 className="product-info__desc-title">О товаре</h3>
          <p className="product-info__desc">{product.description}</p>
        </div>
      </div>

      {/* Блок отзывов */}
      <div className="product-reviews">
        <h2 className="product-reviews__title">
          Отзывы покупателей ({product.reviews.length})
        </h2>

        {product.reviews.map((rev, idx) => (
          <div key={idx} className="review-card">
            <div className="review-card__header">
              <span className="review-card__author">{rev.reviewerName}</span>
              <div className="review-card__stars">
                {Array.from({ length: rev.rating }).map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    size={14}
                    fill="var(--color-rating)"
                    color="var(--color-rating)"
                  />
                ))}
              </div>
            </div>
            <p className="review-card__text">{rev.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
