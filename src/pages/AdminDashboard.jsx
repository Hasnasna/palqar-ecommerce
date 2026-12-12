
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import initialProducts from "../data/products";

function AdminDashboard() {
  const navigate = useNavigate();

  // Load products
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("products");

      if (saved) return JSON.parse(saved);

      localStorage.setItem("products", JSON.stringify(initialProducts));
      return initialProducts;
    } catch {
      return initialProducts;
    }
  });

  // Load orders
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("orders")) || [];
    } catch {
      return [];
    }
  });

  // Product form states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Mobiles");

  // Customer search state
  const [customerSearch, setCustomerSearch] = useState("");

  // Prepare customer information
  const customerMap = new Map();

  orders.forEach((order) => {
    const customer = order.customer || {};

    const email = customer.email || order.email || "";
    const phone = customer.phone || order.phone || "";
    const customerName = customer.name || order.name || "Customer";
    const address = customer.address || order.address || "Not available";

    const key = email
      ? email.trim().toLowerCase()
      : phone
      ? phone.trim()
      : customerName.trim().toLowerCase();

    if (!customerMap.has(key)) {
      customerMap.set(key, {
        name: customerName,
        email: email || "Not available",
        phone: phone || "Not available",
        address,
        totalOrders: 0,
        totalSpent: 0,
      });
    }

    const existingCustomer = customerMap.get(key);

    existingCustomer.totalOrders += 1;
    existingCustomer.totalSpent += Number(order.total || 0);
  });

  const customers = Array.from(customerMap.values());

  // Filter customers
  const filteredCustomers = customers.filter((customer) => {
    const search = customerSearch.toLowerCase().trim();

    return (
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.phone.toLowerCase().includes(search)
    );
  });

  // Calculate revenue
  const revenue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  // Save products
  const saveProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  // Add product
  const addProduct = (e) => {
    e.preventDefault();

    if (!name.trim() || Number(price) <= 0) {
      alert("Enter a valid product name and price.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      category,
    };

    saveProducts([...products, newProduct]);

    setName("");
    setPrice("");
    setCategory("Mobiles");

    alert("Product added successfully!");
  };

  // Delete product
  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      saveProducts(products.filter((product) => product.id !== id));
    }
  };

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? { ...order, status: newStatus }
        : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login");
  };

  // Order status options
  const statuses = [
    "Pending",
    "Confirmed",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  return (
    <div className="admin-dashboard">

      {/* HEADER */}
      <div className="admin-header">
        <div>
          <h1>Palqar Admin Dashboard</h1>
          <p>Welcome, Admin!</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* STATISTICS */}
      <div className="admin-stats">

        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{products.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{orders.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Customers</h3>
          <p>{customers.length}</p>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p>₹{revenue.toLocaleString("en-IN")}</p>
        </div>

      </div>

      {/* ADD PRODUCT */}
      <div className="admin-section">
        <h2>Add New Product</h2>

        <form onSubmit={addProduct}>
          <input
            type="text"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Product price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="1"
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Mobiles</option>
            <option>Laptops</option>
            <option>Audio</option>
            <option>Watches</option>
            <option>Fashion</option>
            <option>Footwear</option>
            <option>Beauty</option>
            <option>Home</option>
            <option>Gaming</option>
            <option>Accessories</option>
          </select>

          <button type="submit">Add Product</button>
        </form>
      </div>

      {/* MANAGE PRODUCTS */}
      <div className="admin-section">
        <h2>Manage Products ({products.length})</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.category || "General"}</td>
                <td>
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </td>
                <td>
                  <button
                    className="admin-action-btn"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CUSTOMER MANAGEMENT */}
      <div className="admin-section">
        <h2>Customer Management ({customers.length})</h2>

        <input
          type="text"
          className="customer-search"
          placeholder="Search by customer name, email or phone..."
          value={customerSearch}
          onChange={(e) => setCustomerSearch(e.target.value)}
        />

        <p className="customer-results">
          Showing {filteredCustomers.length} of {customers.length} customers
        </p>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Orders</th>
              <th>Total Spent</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer, index) => (
                <tr key={index}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.totalOrders}</td>
                  <td>
                    ₹{customer.totalSpent.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No matching customers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ORDER MANAGEMENT */}
      <div className="admin-section">
        <h2>Order Management ({orders.length})</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Total</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order, index) => {
                const customerName =
                  order.customer?.name || order.name || "Customer";

                const customerEmail =
                  order.customer?.email ||
                  order.email ||
                  "Not available";

                const currentStatus = order.status || "Pending";

                return (
                  <tr key={order.id || index}>
                    <td>{order.id}</td>

                    <td>{customerName}</td>

                    <td>{customerEmail}</td>

                    <td>
                      ₹{Number(order.total || 0).toLocaleString("en-IN")}
                    </td>

                    {/* COLOURED STATUS BADGE */}
                    <td>
                      <span
                        className={`status-badge status-${currentStatus.toLowerCase()}`}
                      >
                        {currentStatus}
                      </span>
                    </td>

                    {/* UPDATE STATUS */}
                    <td>
                      <select
                        value={currentStatus}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value)
                        }
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>

                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6">No orders available yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default AdminDashboard;
