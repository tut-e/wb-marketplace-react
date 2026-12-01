// src/components/Skeleton/ProductSkeleton.jsx
import "./ProductSkeleton.css";

export const ProductSkeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-box skeleton-card__img" />
      <div className="skeleton-box skeleton-card__line skeleton-card__line--short" />
      <div className="skeleton-box skeleton-card__line" />
      <div className="skeleton-box skeleton-card__btn" />
    </div>
  );
};
