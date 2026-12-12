# ZIVO – E-commerce Product Listing and Details Application

ZIVO is a responsive e-commerce web application developed as part of the Palqar Frontend Developer Internship assignment.

It provides a user-friendly shopping experience with product browsing, search, category filtering, product details, cart management and checkout functionality.

## Features

### Home Page
- Responsive homepage with promotional sections.
- Dynamic product categories fetched from DummyJSON API.
- Featured products section.

### Product Listing
- Product data fetched from DummyJSON API.
- Product search by name, brand and category.
- Category-based filtering.
- Clear filters functionality.
- No Products Found message for unmatched searches.
- Product information including images, prices, ratings, discounts and stock.

### Product Details
- Individual product details using product ID.
- Multiple product images with image selection.
- Product description, brand, rating and stock information.
- Add to Cart functionality.

### Shopping Cart
- Add products to cart.
- Buy Now option for direct checkout.
- Increase and decrease product quantities.
- Remove products from cart.
- Automatic total price calculation.

### Checkout and Orders
- Customer delivery information form.
- Order placement and confirmation.
- Order history.
- Order cancellation.
- Order status tracking.
- LocalStorage-based cart and order data persistence.

### UI/UX
- Responsive design for desktop, tablet and mobile.
- Consistent styling and interactive buttons.
- Loading, error and empty-product states.

## Technologies Used

- React.js
- JavaScript
- React Router
- HTML5
- CSS3
- DummyJSON API
- LocalStorage
- Vite
- Git and GitHub
- Vercel

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/Hasnasna/palqar-ecommerce.git
```

Navigate to the project directory:

```bash
cd palqar-ecommerce
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Production Build

To create a production build:

```bash
npm run build
```

## API Integration

Product information is retrieved from the DummyJSON Products API.

API Endpoint:

https://dummyjson.com/products

## Project Links

- **GitHub Repository:** https://github.com/Hasnasna/palqar-ecommerce
- **Live Application:** https://zivo-ecommerce.vercel.app

## Development Approach

The application was developed using reusable React components and React Router for navigation between pages.

Product information is dynamically retrieved from the DummyJSON API. React Hooks are used for state management and handling API requests.

LocalStorage is used to maintain shopping cart and order information in the browser.

The application includes product search, category filtering, product details, cart management, checkout and order history functionality.

## Deployment

The application is deployed using Vercel with GitHub integration. Updates pushed to the main branch can trigger automatic deployments.

---

**ZIVO – Your One-Stop Destination for Online Shopping.**