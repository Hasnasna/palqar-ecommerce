
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Checkout.css";

// Format prices consistently
const formatPrice = (price) => {
  return Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

function Checkout({ cart, clearCart, setCart }) {
  const [placedOrder, setPlacedOrder] = useState(null);

  // Group identical products and calculate quantities
  const groupedItems = cart.reduce((groups, item) => {
    const existing = groups.find(
      (product) => product.id === item.id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      groups.push({
        ...item,
        quantity: 1,
      });
    }

    return groups;
  }, []);

  // Calculate total amount
  const total = groupedItems.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * item.quantity,
    0
  );

  // Increase quantity
  const increaseQuantity = (productId) => {
    const product = cart.find(
      (item) => item.id === productId
    );

    if (product) {
      setCart((prev) => [...prev, product]);
    }
  };

  // Decrease quantity
  const decreaseQuantity = (productId) => {
    const index = cart.findIndex(
      (item) => item.id === productId
    );

    if (index !== -1) {
      setCart((prev) =>
        prev.filter((_, i) => i !== index)
      );
    }
  };

  // Remove all units of a product
  const removeProduct = (productId) => {
    setCart((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  // Place order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    const formData = new FormData(e.target);

    const customer = {
      name: formData.get("name"),
      email: formData.get("email"),
      address: formData.get("address"),
      phone: formData.get("phone"),
    };

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: groupedItems.map((item) => ({
        ...item,
        name: item.name || item.title,
        price: Number(item.price),
      })),
      total,
      customer,
      status: "Pending",
    };

    // Save order in LocalStorage
    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    existingOrders.push(newOrder);

    localStorage.setItem(
      "orders",
      JSON.stringify(existingOrders)
    );

    setPlacedOrder(newOrder);
    clearCart();
  };

  // Order success
  if (placedOrder) {
    return (
      <div className="checkout">
        <div className="success-card">
          <h1>✓</h1>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for shopping with Palqar.</p>

          <h3>Order ID: {placedOrder.id}</h3>
          <p>Status: {placedOrder.status}</p>

          <h3>Order Summary</h3>

          {placedOrder.items.map((item) => (
            <div key={item.id}>
              <p>
                {item.name} × {item.quantity}
              </p>

              <p>
                ₹{formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}

          <h2>
            Total: ₹{formatPrice(placedOrder.total)}
          </h2>

          <p>
            Delivery Address: {placedOrder.customer.address}
          </p>

          <Link to="/orders">
            <button>View My Orders</button>
          </Link>

          <Link to="/">
            <button>Continue Shopping</button>
          </Link>
        </div>
      </div>
    );
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="checkout">
        <h1>Checkout</h1>
        <h2>Your cart is empty!</h2>

        <Link to="/products">
          <button>Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-layout">

        {/* ORDER SUMMARY */}
        <section className="order-summary">
          <h2>Order Summary</h2>

          {groupedItems.map((item) => (
            <div className="checkout-item" key={item.id}>
              <h3>{item.name || item.title}</h3>

              <p>
                Price: ₹{formatPrice(item.price)}
              </p>

              {/* QUANTITY CONTROLS */}
              <div className="quantity-controls">
                <button
                  type="button"
                  onClick={() => decreaseQuantity(item.id)}
                  disabled={item.quantity === 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <p>
                Subtotal: ₹
                {formatPrice(
                  Number(item.price) * item.quantity
                )}
              </p>

              <button
                type="button"
                onClick={() => removeProduct(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>
            Total Amount: ₹{formatPrice(total)}
          </h2>
        </section>

        {/* CUSTOMER DETAILS */}
        <section className="customer-details">
          <h2>Delivery Details</h2>

          <form onSubmit={handlePlaceOrder}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              autoComplete="name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              autoComplete="email"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              autoComplete="tel"
              required
            />

            <textarea
              name="address"
              placeholder="Full Delivery Address"
              autoComplete="street-address"
              required
            />

            <button type="submit">
              Place Order · ₹{formatPrice(total)}
            </button>
          </form>
        </section>

      </div>
    </div>
  );
}

export default Checkout;
