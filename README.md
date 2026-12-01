# Wildberries Clone — E-Commerce Marketplace SPA

![React](https://shields.io/badge/React-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![JavaScript](https://shields.io/badge/JavaScript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![CSS3](https://shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Vite](https://shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

Современное одностраничное приложение (SPA) интернет-магазина, вдохновлённое дизайн-системой Wildberries. Реализовано на чистом JavaScript и React с фокусом на производительность, чистую архитектуру и UX.

## Функциональность

- **Каталог товаров:** адаптивная сетка карточек, отображение скидок, рейтингов и склонение отзывов, Skeleton-заглушки при загрузке.
- **Умный поиск и фильтрация:** живой поиск по названию и бренду с оптимизацией через кастомный хук `useDebounce`, фильтрация по категориям, диапазону цен и высокому рейтингу.
- **Сортировка и URL-синхронизация:** все активные фильтры и сортировка сохраняются в `URLSearchParams`, позволяя делиться ссылкой на подборку.
- **Детальная страница товара:** галерея изображений с переключением миниатюр, описание, характеристики и отзывы покупателей.
- **Корзина и оформление заказа:** управление состоянием через `Context API + useReducer`, персистентность в `localStorage`, выборочный заказ позиций чекбоксами, автоматический расчёт скидки и модальное окно оформления с валидацией.

## Стек технологий

- **React 18** (Hooks: `useReducer`, `useMemo`, `useEffect`, кастомные хуки)
- **JavaScript (ES6+)**
- **React Router DOM** (клиентский роутинг и работа с `useSearchParams`)
- **CSS3** (CSS Variables, CSS Grid, Flexbox, адаптивная вёрстка)
- **Vite** + **Lucide React**

## Запуск проекта локально

```bash
git clone https://github.com/tut-e/wb-marketplace-react
cd wb-marketplace-react
npm install
npm run dev
```
