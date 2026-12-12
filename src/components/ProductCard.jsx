
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const productName = product.name || product.title;
  const productImage = product.image || product.thumbnail;
  const rating = Number(product.rating) || 0;
  const discount = Number(product.discountPercentage) || 0;
  const stock = product.stock;

  const originalPrice =
    discount > 0
      ? product.price / (1 - discount / 100)
      : null;

  // Add to cart
  const handleAddToCart = () => {
    if (typeof onAddToCart === "function" && stock !== 0) {
      onAddToCart(product);
      alert(`${productName} added to cart!`);
    }
  };

  // Buy Now: Add product and navigate to checkout
  const handleBuyNow = () => {
    if (typeof onAddToCart === "function" && stock > 0) {
      onAddToCart(product);
      navigate("/checkout");
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">

        {discount > 0 && (
          <span className="discount-badge">
            {Math.round(discount)}% OFF
          </span>
        )}

        <button
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

        <img
          src={productImage}
          alt={productName}
          onClick={() => navigate(`/product/${product.id}`)}
        />
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category || "Featured Product"}
        </p>

        <h3 onClick={() => navigate(`/product/${product.id}`)}>
          {productName}
        </h3>

        <div className="product-rating">
          <span>★ {rating.toFixed(1)}</span>
          <small>Customer rating</small>
        </div>

        <div className="product-price">
          <strong>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </strong>

          {originalPrice && (
            <del>
              ₹{Math.round(originalPrice).toLocaleString("en-IN")}
            </del>
          )}
        </div>

        <p className={stock > 0 ? "stock-available" : "stock-unavailable"}>
          {stock > 0
            ? `In Stock (${stock} available)`
            : stock === 0
            ? "Out of Stock"
            : "Stock information unavailable"}
        </p>

        <div className="product-actions">
          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
            disabled={stock === 0}
          >
            Add to Cart
          </button>

          <button
            className="buy-now-btn"
            onClick={handleBuyNow}
            disabled={stock <= 0 || typeof onAddToCart !== "function"}
          >
            Buy Now
          </button>

          <button
            className="details-btn"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
