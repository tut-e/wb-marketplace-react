// src/api/productsApi.js
const BASE_URL = "https://dummyjson.com";
const RUB_RATE = 92; // Условный курс для реалистичных цен в рублях

const CATEGORY_MAP = {
  smartphones: "Смартфоны",
  laptops: "Ноутбуки",
  fragrances: "Парфюмерия",
  skincare: "Уход за кожей",
  groceries: "Продукты",
  "home-decoration": "Декор для дома",
  furniture: "Мебель",
  tops: "Одежда",
  "womens-dresses": "Платья",
  "womens-shoes": "Женская обувь",
  "mens-shirts": "Мужские рубашки",
  "mens-shoes": "Мужская обувь",
  "mens-watches": "Часы",
  "womens-watches": "Женские часы",
  "womens-bags": "Сумки",
  "womens-jewellery": "Украшения",
  sunglasses: "Очки",
  automotive: "Автотовары",
  motorcycle: "Мототовары",
  lighting: "Освещение",
};

// Адаптер: превращаем сырой объект API в удобную модель для нашего UI
const mapProduct = (item) => {
  const currentPrice = Math.round(item.price * RUB_RATE);
  const discount = Math.round(item.discountPercentage || 10);
  const oldPrice = Math.round(currentPrice / (1 - discount / 100));

  return {
    id: item.id,
    title: item.title,
    brand: item.brand || "WB Brand",
    description: item.description,
    categorySlug: item.category,
    categoryName: CATEGORY_MAP[item.category] || item.category,
    price: currentPrice,
    oldPrice,
    discount,
    rating: Number(item.rating.toFixed(1)),
    reviewsCount: item.reviews ? item.reviews.length * 14 + item.id : 12,
    reviews: item.reviews || [],
    thumbnail: item.thumbnail,
    images: item.images || [item.thumbnail],
    stock: item.stock,
  };
};

export const fetchProducts = async (limit = 100) => {
  const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!response.ok) {
    throw new Error("Не удалось загрузить каталог товаров");
  }
  const data = await response.json();
  return data.products.map(mapProduct);
};

export const fetchProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error("Товар не найден");
  }
  const data = await response.json();
  return mapProduct(data);
};
