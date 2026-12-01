// src/api/productsApi.js
import { MOCK_PRODUCTS } from "./mockProducts";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchProducts = async () => {
  await delay(350);
  return MOCK_PRODUCTS;
};

export const fetchProductById = async (id) => {
  await delay(250);
  const product = MOCK_PRODUCTS.find((item) => item.id === Number(id));
  if (!product) {
    throw new Error("Товар не найден");
  }
  return product;
};
