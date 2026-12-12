
import { useState, useEffect } from "react";
import "./Orders.css";

// Format prices consistently
const formatPrice = (price) => {
  return Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  // Load saved orders
  useEffect(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch (error) {
      console.error("Unable to load orders:", error);
      setOrders([]);
    }
  }, []);

  // Cancel an order
  const cancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const updatedOrders = orders.map((order) =>
      String(order.id) === String(orderId)
        ? { ...order, status: "Cancelled" }
        : order
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );
  };

  // Filter orders by Order ID
  const filteredOrders = orders.filter((order) =>
    String(order.id)
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  // Get order status
  const getStatus = (status) => {
    return status || "Pending";
  };

  // Get status CSS class
  const getStatusClass = (status) => {
    return getStatus(status).toLowerCase();
  };

  return (
    <div className="orders-page">

      {/* HEADER */}
      <div className="orders-header">
        <div>
          <span className="orders-label">ZIVO ACCOUNT</span>
          <h1>My Orders</h1>
          <p>Track and manage all your purchases.</p>
        </div>

        <div className="order-count">
          <h2>{orders.length}</h2>
          <span>Total Orders</span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="orders-search">
        <input
          type="text"
          placeholder="Search by Order ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          onClick={() => setSearch(search.trim())}
        >
          Search
        </button>
      </div>

      {/* ORDER LIST */}
      <div className="orders-list">

        {filteredOrders.length === 0 ? (
          <div className="no-orders">
            <div className="empty-icon">📦</div>
            <h2>No Orders Found</h2>

            <p>
              {search
                ? "Try searching with another Order ID."
                : "Your purchased products will appear here."}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const status = getStatus(order.status);

            const items = Array.isArray(order.items)
              ? order.items
              : [];

            return (
              <div className="order-card" key={order.id}>

                {/* CARD HEADER */}
                <div className="order-card-header">
                  <div>
                    <span className="order-small-label">
                      ORDER ID
                    </span>

                    <h3>#{order.id}</h3>

                    <p>
                      {order.date
                        ? order.date
                        : "Date unavailable"}
                    </p>
                  </div>

                  <span
                    className={`order-status ${getStatusClass(status)}`}
                  >
                    {status}
                  </span>
                </div>

                {/* PRODUCTS */}
                <div className="order-products">
                  <h4>Products Ordered</h4>

                  {items.map((item, index) => (
                    <div className="order-product" key={`${item.id}-${index}`}>
                      <div>
                        <strong>
                          {item.name || item.title || "Product"}
                        </strong>

                        <span>
                          Quantity: {item.quantity || 1}
                        </span>
                      </div>

                      <strong>
                        ₹
                        {formatPrice(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        )}
                      </strong>
                    </div>
                  ))}

                  {items.length === 0 && (
                    <p>No product details available.</p>
                  )}
                </div>

                {/* TOTAL */}
                <div className="order-total">
                  <span>Total Amount</span>

                  <h2>
                    ₹{formatPrice(order.total)}
                  </h2>
                </div>

                {/* CUSTOMER DETAILS */}
                <div className="order-customer">
                  <h4>Delivery Details</h4>

                  <p>
                    <strong>Name:</strong>{" "}
                    {order.customer?.name || "Not available"}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {order.customer?.email || "Not available"}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {order.customer?.address || "Not available"}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {order.customer?.phone || "Not available"}
                  </p>
                </div>

                {/* ORDER PROGRESS */}
                {status !== "Cancelled" && (
                  <div className="order-progress">
                    <div className="progress-track">

                      {[
                        "Pending",
                        "Confirmed",
                        "Shipped",
                        "Delivered",
                      ].map((step, index) => {
                        const stages = [
                          "Pending",
                          "Confirmed",
                          "Shipped",
                          "Delivered",
                        ];

                        const currentIndex = stages.indexOf(status);

                        return (
                          <div
                            className={`progress-step ${
                              currentIndex >= index ? "active" : ""
                            }`}
                            key={step}
                          >
                            <span className="progress-dot">
                              {currentIndex >= index ? "✓" : ""}
                            </span>

                            <span>{step}</span>
                          </div>
                        );
                      })}

                    </div>
                  </div>
                )}

                {/* ACTIONS */}
                {status === "Pending" && (
                  <div className="order-actions">
                    <button
                      className="cancel-order-btn"
                      onClick={() => cancelOrder(order.id)}
                    >
                      Cancel Order
                    </button>
                  </div>
                )}

              </div>
            );
          })
        )}

      </div>
    </div>
  );
}

export default Orders;
