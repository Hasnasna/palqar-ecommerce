
import { useNavigate } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  const productName = product.name || product.title;
  const productImage = product.image || product.thumbnail;
  const description = product.description || "No description available.";
  const rating = product.rating;
  const discount = product.discountPercentage;
  const stock = product.stock;

  const handleAddToCart = () => {
    if (typeof onAddToCart === "function") {
      onAddToCart(product);
      alert(`${productName} added to cart!`);
    }
  };

  return (
    <div className="product-card">
      <img
        src={productImage}
        alt={productName}
        onClick={() => navigate(`/product/${product.id}`)}
        style={{ cursor: "pointer" }}
      />

      <div className="product-info">
        <h3 onClick={() => navigate(`/product/${product.id}`)}>
          {productName}
        </h3>

        <p className="product-description">
          {description}
        </p>

        <p className="price">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </p>

        {rating !== undefined && (
          <p>⭐ Rating: {rating} / 5</p>
        )}

        {discount !== undefined && (
          <p className="product-discount">
            Discount: {Number(discount).toFixed(2)}%
          </p>
        )}

        {stock !== undefined && (
          <p className="product-stock">
            Stock: {stock} units
          </p>
        )}

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>

        <button onClick={() => navigate(`/product/${product.id}`)}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
