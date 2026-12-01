// src/utils/formatters.js
export const formatPrice = (price) => {
  return new Intl.NumberFormat("ru-RU").format(Math.round(price)) + " ₽";
};

export const pluralizeReviews = (count) => {
  const cases = [2, 0, 1, 1, 1, 2];
  const titles = ["отзыв", "отзыва", "отзывов"];
  const index =
    count % 100 > 4 && count % 100 < 20
      ? 2
      : cases[count % 10 < 5 ? count % 10 : 5];
  return `${count} ${titles[index]}`;
};
