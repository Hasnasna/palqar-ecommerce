
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setSelectedImage("");

        const response = await fetch(
          `https://dummyjson.com/products/${id}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          throw new Error("Product not found.");
        }

        if (!response.ok) {
          throw new Error("Unable to load product details.");
        }

        const data = await response.json();

        const productImages = [
          ...new Set(
            [data.thumbnail, ...(data.images || [])].filter(Boolean)
          ),
        ];

        const formattedProduct = {
          id: data.id,
          name: data.title,
          price: data.price,
          image: data.thumbnail,
          images: productImages,
          description: data.description,
          category: data.category,
          brand: data.brand,
          rating: data.rating,
          stock: data.stock,
          discountPercentage: data.discountPercentage,
        };

        setProduct(formattedProduct);
        setSelectedImage(formattedProduct.image);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  // Add product to cart
  const handleAddToCart = () => {
    if (product && product.stock > 0 && typeof addToCart === "function") {
      addToCart(product);
      alert(`${product.name} added to cart!`);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="product-details-message">
        <h2>Loading product details...</h2>
      </div>
    );
  }

  // Error and invalid product state
  if (error || !product) {
    return (
      <div className="product-details-message">
        <h2>{error || "Product not found."}</h2>

        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">

      <button
        className="back-button"
        onClick={() => navigate("/products")}
      >
        ← Back to Products
      </button>

      <div className="product-details-container">

        {/* PRODUCT IMAGES */}
        <div className="product-details-image">

          <img
            className="main-product-image"
            src={selectedImage || product.image}
            alt={product.name}
          />

          {/* IMAGE THUMBNAILS */}
          <div className="product-image-thumbnails">
            {product.images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={
                  selectedImage === image
                    ? "thumbnail-button active-thumbnail"
                    : "thumbnail-button"
                }
                onClick={() => setSelectedImage(image)}
                aria-label={`View product image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                />
              </button>
            ))}
          </div>

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="product-details-info">

          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          {product.brand && (
            <p>
              <strong>Brand:</strong> {product.brand}
            </p>
          )}

          <p className="details-rating">
            ⭐ {Number(product.rating).toFixed(1)} / 5
          </p>

          {/* PRICE IN INDIAN RUPEES */}
          <p className="details-price">
            ₹{Number(product.price).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>

          <p className="details-discount">
            {Number(product.discountPercentage).toFixed(2)}% discount
          </p>

          <p className="details-stock">
            {product.stock > 0
              ? `In Stock: ${product.stock} units`
              : "Out of Stock"}
          </p>

          <h3>Product Description</h3>

          <p className="details-description">
            {product.description}
          </p>

          <button
            className="details-cart-button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
