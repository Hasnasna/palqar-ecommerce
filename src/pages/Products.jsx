
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  // Read search keyword from Navbar URL
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const selectedCategory = searchParams.get("category") || "All";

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
          throw new Error("Unable to load products. Please try again.");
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

  // Get unique categories from API
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        products.map((product) => product.category).filter(Boolean)
      ),
    ];
  }, [products]);

  // Update category in URL
  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams);

    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    setSearchParams(params);
  };

  // Search products across all loaded products
  const filteredProducts = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return products.filter((product) => {
      const title = (product.title || "").toLowerCase();
      const description = (product.description || "").toLowerCase();
      const brand = (product.brand || "").toLowerCase();
      const category = (product.category || "").toLowerCase();

      const matchesSearch =
        !searchText ||
        title.includes(searchText) ||
        description.includes(searchText) ||
        brand.includes(searchText) ||
        category.includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  // Clear search and category filters
  const clearFilters = () => {
    setSearch("");
    setSearchParams({});
  };

  // Loading state
  if (loading) {
    return (
      <div className="products-message">
        <h2>Loading products...</h2>
        <p>Please wait.</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="products-message">
        <h2>Something went wrong</h2>
        <p>{error}</p>

        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="products-page">

      {/* PAGE HEADING */}
      <div className="products-heading">
        <h1>Our Products</h1>
        <p>Discover amazing products at great prices.</p>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="product-filters">

        <input
          type="search"
          placeholder="Search by product, brand or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={clearFilters}
        >
          Clear Filters
        </button>

      </div>

      {/* PRODUCT COUNT */}
      <p className="product-count">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {/* PRODUCT LIST */}
      {filteredProducts.length > 0 ? (
        <div className="product-list">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="products-message">
          <h2>No Products Found</h2>

          <p>
            {search.trim()
              ? `We couldn't find any products matching "${search.trim()}".`
              : "No products are available in this category."}
          </p>

          <p>Try another product name or clear your filters.</p>

          <button onClick={clearFilters}>
            Show All Products
          </button>
        </div>
      )}

    </div>
  );
}

export default Products;
