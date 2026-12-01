// src/pages/CartPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, CheckCircle2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatters";
import "./CartPage.css";

export const CartPage = () => {
  const {
    items,
    summary,
    increment,
    decrement,
    removeItem,
    toggleSelect,
    toggleSelectAll,
    clearSelected,
  } = useCart();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [formError, setFormError] = useState("");

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      setFormError("Пожалуйста, заполните все поля для доставки");
      return;
    }
    setFormError("");
    clearSelected();
    setIsModalOpen(false);
    setIsOrderSuccess(true);
    setFormData({ name: "", phone: "", address: "" });
  };

  if (isOrderSuccess) {
    return (
      <div className="cart-card cart-empty">
        <CheckCircle2
          size={56}
          color="var(--color-success)"
          style={{ margin: "0 auto" }}
        />
        <h2 className="cart-empty__title">Заказ успешно оформлен!</h2>
        <p className="cart-empty__text">
          Мы уже начали собирать ваши товары. Уведомление о доставке придёт по
          СМС.
        </p>
        <Link
          to="/"
          className="cart-empty__btn"
          onClick={() => setIsOrderSuccess(false)}
        >
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-card cart-empty">
        <ShoppingBag
          size={56}
          color="var(--text-secondary)"
          style={{ margin: "0 auto" }}
        />
        <h2 className="cart-empty__title">В корзине пока пусто</h2>
        <p className="cart-empty__text">
          Загляните в каталог — там тысячи товаров со скидками
        </p>
        <Link to="/" className="cart-empty__btn">
          Перейти к покупкам
        </Link>
      </div>
    );
  }

  return (
    <section className="cart-page">
      <h1 className="cart-page__title">
        Корзина{" "}
        <span className="cart-page__count">{summary.totalCount} шт.</span>
      </h1>

      <div className="cart-layout">
        {/* Левая колонка: список товаров */}
        <div className="cart-card">
          <div className="cart-controls">
            <label className="cart-checkbox-label">
              <input
                type="checkbox"
                className="cart-checkbox"
                checked={summary.isAllSelected}
                onChange={toggleSelectAll}
              />
              <span>Выбрать все</span>
            </label>
          </div>

          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <input
                type="checkbox"
                className="cart-checkbox"
                checked={item.selected}
                onChange={() => toggleSelect(item.id)}
              />

              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-item__img"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `https://loremflickr.com{encodeURIComponent(
                    item.categorySlug
                  )}?lock=${item.id}`;
                }}
              />

              <div className="cart-item__info">
                <Link to={`/product/${item.id}`} className="cart-item__title">
                  {item.title}
                </Link>
                <span className="cart-item__brand">{item.brand}</span>
              </div>

              <div className="cart-item__counter">
                <button
                  type="button"
                  className="cart-item__counter-btn"
                  onClick={() => decrement(item.id)}
                >
                  −
                </button>
                <span className="cart-item__qty">{item.quantity}</span>
                <button
                  type="button"
                  className="cart-item__counter-btn"
                  onClick={() => increment(item.id)}
                >
                  +
                </button>
              </div>

              <div className="cart-item__prices">
                <div className="cart-item__price">
                  {formatPrice(item.price * item.quantity)}
                </div>
                <div className="cart-item__old-price">
                  {formatPrice(item.oldPrice * item.quantity)}
                </div>
              </div>

              <button
                type="button"
                className="cart-item__delete"
                title="Удалить из корзины"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Правая колонка: блок Итого */}
        <aside className="cart-card cart-summary">
          <div className="cart-summary__row">
            <span>Товары, {summary.selectedCount} шт.</span>
            <span>{formatPrice(summary.totalOldPrice)}</span>
          </div>

          <div className="cart-summary__row cart-summary__row--discount">
            <span>Моя скидка</span>
            <span>−{formatPrice(summary.totalDiscount)}</span>
          </div>

          <div className="cart-summary__row">
            <span>Доставка</span>
            <span style={{ color: "var(--color-success)", fontWeight: 600 }}>
              Бесплатно
            </span>
          </div>

          <div className="cart-summary__total">
            <span>Итого</span>
            <span>{formatPrice(summary.totalPrice)}</span>
          </div>

          <button
            type="button"
            className="cart-summary__order-btn"
            disabled={summary.selectedCount === 0}
            onClick={() => setIsModalOpen(true)}
          >
            Заказать
          </button>
        </aside>
      </div>

      {/* Модальное окно оформления заказа */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
            >
              <X size={22} />
            </button>

            <h2 className="modal-title">Оформление заказа</h2>

            <form onSubmit={handleOrderSubmit}>
              <div className="modal-field">
                <label className="modal-label">Получатель (ФИО)</label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="Иванов Иван Иванович"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label className="modal-label">Телефон</label>
                <input
                  type="tel"
                  className="modal-input"
                  placeholder="+7 (999) 123-45-67"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div className="modal-field">
                <label className="modal-label">Пункт выдачи или адрес</label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="г. Москва, ул. Ленина, д. 10"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                />
              </div>

              {formError && <p className="modal-error">{formError}</p>}

              <button
                type="submit"
                className="cart-summary__order-btn"
                style={{ marginTop: "16px" }}
              >
                Подтвердить заказ на {formatPrice(summary.totalPrice)}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
