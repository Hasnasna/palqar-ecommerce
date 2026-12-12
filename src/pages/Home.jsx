
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import initialProducts from "../data/products";
import "./Home.css";

function Home({ cart, addToCart, removeFromCart }) {
  const navigate = useNavigate();

  const products =
    JSON.parse(localStorage.getItem("products")) || initialProducts;

  const categories = [
    "Mobiles",
    "Laptops",
    "Audio",
    "Watches",
    "Fashion",
    "Footwear",
    "Beauty",
    "Home",
    "Gaming",
    "Accessories"
  ];

  const featuredProducts = products.slice(0, 8);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  // Navigate to selected category
  const openCategory = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="home">

      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO PALQAR</span>

          <h1>Everything You Love, All in One Place.</h1>

          <p>
            Discover amazing products across electronics, fashion,
            beauty, home and more.
          </p>

          <button onClick={() => navigate("/products")}>
            Shop Now →
          </button>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="home-section">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category}
              className="category-card"
              onClick={() => openCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Deals Banner */}
      <section className="deals-banner">
        <div>
          <h2>Discover Something Amazing!</h2>
          <p>Explore our latest collection at great prices.</p>
        </div>

        <button onClick={() => navigate("/products")}>
          Explore Products
        </button>
      </section>

      {/* Featured Products */}
      <section className="home-section" id="featured">
        <div className="section-heading">
          <h2>Featured Products</h2>

          <button onClick={() => navigate("/products")}>
            View All →
          </button>
        </div>

        <div className="product-list">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Shopping Cart */}
      <section className="home-cart">
        <h2>Your Shopping Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty. Start shopping!</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <h3>{item.name}</h3>

                <p>
                  Price: ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>
              </div>
            ))}

            <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>PALQAR</h2>

        <p>Your one-stop destination for online shopping.</p>

        <p>© 2026 Palqar. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
