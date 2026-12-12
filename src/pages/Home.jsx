
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "./Home.css";

// Format prices consistently
const formatPrice = (price) => {
  return Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

function Home({ cart, addToCart, removeFromCart }) {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from DummyJSON API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products?limit=194",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  // Get actual categories from API
  const categories = [
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    ),
  ];

  // Show first 8 products as featured products
  const featuredProducts = products.slice(0, 8);

  // Calculate cart total
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  // Navigate to selected category
  const openCategory = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="home">

      {/* HERO BANNER */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO ZIVO</span>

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

      {/* SHOP BY CATEGORY */}
      <section className="home-section">
        <h2>Shop by Category</h2>

        {loading ? (
          <p>Loading categories...</p>
        ) : error ? (
          <p>Unable to load categories.</p>
        ) : (
          <div className="category-grid">
            {categories.map((category) => (
              <button
                key={category}
                className="category-card"
                onClick={() => openCategory(category)}
              >
                {category
                  .split("-")
                  .map(
                    (word) =>
                      word.charAt(0).toUpperCase() + word.slice(1)
                  )
                  .join(" ")}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* DEALS BANNER */}
      <section className="deals-banner">
        <div>
          <h2>Discover Something Amazing!</h2>
          <p>Explore our latest collection at great prices.</p>
        </div>

        <button onClick={() => navigate("/products")}>
          Explore Products
        </button>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="home-section" id="featured">
        <div className="section-heading">
          <h2>Featured Products</h2>

          <button onClick={() => navigate("/products")}>
            View All →
          </button>
        </div>

        {loading ? (
          <p>Loading featured products...</p>
        ) : error ? (
          <p>Unable to load featured products.</p>
        ) : (
          <div className="product-list">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* SHOPPING CART */}
      <section className="home-cart">
        <h2>Your Shopping Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty. Start shopping!</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <h3>{item.title || item.name}</h3>

                <p>
                  Price: ₹{formatPrice(item.price)}
                </p>

                <button onClick={() => removeFromCart(index)}>
                  Remove
                </button>
              </div>
            ))}

            <h3>Total: ₹{formatPrice(total)}</h3>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <h2>ZIVO</h2>

        <p>Your one-stop destination for online shopping.</p>

        <p>© 2026 ZIVO. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
