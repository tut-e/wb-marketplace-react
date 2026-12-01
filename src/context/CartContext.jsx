// src/context/CartContext.jsx
import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "wb_store_cart_v1";

const getInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return { items: new Array(), favorites: new Array() };
    }
    const parsed = JSON.parse(saved);
    return {
      items: parsed.items || new Array(),
      favorites: parsed.favorites || new Array(),
    };
  } catch {
    return { items: new Array(), favorites: new Array() };
  }
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return {
        ...state,
        items: state.items.concat({
          ...action.payload,
          quantity: 1,
          selected: true,
        }),
      };
    }

    case "INCREMENT":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };

    case "DECREMENT":
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case "TOGGLE_SELECT":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, selected: !item.selected }
            : item,
        ),
      };

    case "TOGGLE_SELECT_ALL": {
      const allSelected = state.items.every((item) => item.selected);
      return {
        ...state,
        items: state.items.map((item) => ({ ...item, selected: !allSelected })),
      };
    }

    case "CLEAR_SELECTED":
      return {
        ...state,
        items: state.items.filter((item) => !item.selected),
      };

    case "TOGGLE_FAVORITE": {
      const exists = state.favorites.includes(action.payload);
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((id) => id !== action.payload)
          : state.favorites.concat(action.payload),
      };
    }

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, null, getInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const summary = useMemo(() => {
    const totalCount = state.items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
    const selectedItems = state.items.filter((item) => item.selected);
    const selectedCount = selectedItems.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
    const totalPrice = selectedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const totalOldPrice = selectedItems.reduce(
      (sum, item) => sum + item.oldPrice * item.quantity,
      0,
    );
    const totalDiscount = totalOldPrice - totalPrice;

    return {
      totalCount,
      selectedCount,
      totalPrice,
      totalOldPrice,
      totalDiscount,
      isAllSelected:
        state.items.length > 0 && state.items.every((i) => i.selected),
    };
  }, [state.items]);

  const addItem = (product) => dispatch({ type: "ADD_ITEM", payload: product });
  const increment = (id) => dispatch({ type: "INCREMENT", payload: id });
  const decrement = (id) => dispatch({ type: "DECREMENT", payload: id });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });
  const toggleSelect = (id) => dispatch({ type: "TOGGLE_SELECT", payload: id });
  const toggleSelectAll = () => dispatch({ type: "TOGGLE_SELECT_ALL" });
  const clearSelected = () => dispatch({ type: "CLEAR_SELECTED" });

  const toggleFavorite = (id) =>
    dispatch({ type: "TOGGLE_FAVORITE", payload: id });
  const isFavorite = (id) => state.favorites.includes(id);

  const getItemQuantity = (id) => {
    const found = state.items.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        favorites: state.favorites,
        summary,
        addItem,
        increment,
        decrement,
        removeItem,
        toggleSelect,
        toggleSelectAll,
        clearSelected,
        toggleFavorite,
        isFavorite,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart должен использоваться внутри CartProvider");
  }
  return context;
};
