# ZIVO – E-commerce Product Listing and Details Application

ZIVO is a responsive e-commerce web application developed as part of the Palqar Frontend Developer Internship assignment.

## Features
- Responsive home page and product listing.
- Product data fetched from DummyJSON API.
- Product search and category filtering.
- Product details with images, price, rating and stock.
- Shopping cart with quantity management.
- Checkout and order history.
- Demo admin login and dashboard.
- Product, customer and order management.
- Loading, error and invalid-product handling.

## Technologies Used
- React.js
- JavaScript
- React Router
- HTML5
- CSS3
- DummyJSON API
- LocalStorage
- Vite

## Installation and Setup

```bash
git clone https://github.com/Hasnasna/palqar-ecommerce.git
cd palqar-ecommerce
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Demo Admin Login
- Email: admin@zivo.com
- Password: admin123

Note: This is a demonstration login. Admin authentication and application data use browser LocalStorage. This is not production-grade authentication or a backend database.

## API
https://dummyjson.com/products

## Project Links
- GitHub: https://github.com/Hasnasna/palqar-ecommerce
- Live Application: https://zivo-ecommerce.vercel.app

## Development Approach
The application was developed using reusable React components and React Router for navigation. Product information is retrieved from the DummyJSON API. LocalStorage is used to maintain cart, order and demo admin data in the browser.

## Deployment
Deployed using Vercel with GitHub integration.