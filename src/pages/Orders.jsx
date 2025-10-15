import React, { useState, useEffect } from 'react';
import API from '../api'; // Import our API client

const Orders = ({ user, language }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  // --- COMPLETE TRANSLATIONS OBJECT ---
  const translations = {
    en: {
      title: "Product Orders",
      subtitle: "Manage and track orders from all your connected stores",
      all: "All Orders",
      pending: "Pending",
      confirmed: "Confirmed",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
      orderId: "Order ID",
      customer: "Customer",
      product: "Product",
      quantity: "Quantity",
      price: "Price",
      status: "Status",
      date: "Order Date",
      actions: "Actions",
      total: "Total",
      viewDetails: "View Details",
      updateStatus: "Update Status",
      noOrders: "No orders found for this filter.",
      platform: "Platform",
      contact: "Contact",
      address: "Delivery Address",
      markShipped: "Mark as Shipped",
      markDelivered: "Mark as Delivered",
      earnings: "Total Earnings"
    },
    kn: {
      title: "ಉತ್ಪನ್ನ ಆರ್ಡರ್ಗಳು",
      subtitle: "ನಿಮ್ಮ ಎಲ್ಲಾ ಸಂಪರ್ಕಿತ ಅಂಗಡಿಗಳಿಂದ ಆರ್ಡರ್ಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
      all: "ಎಲ್ಲಾ ಆರ್ಡರ್ಗಳು",
      pending: "ಬಾಕಿ ಉಳಿದಿದೆ",
      confirmed: "ದೃಢೀಕರಿಸಲಾಗಿದೆ",
      shipped: "ಕಳುಹಿಸಲಾಗಿದೆ",
      delivered: "ವಿತರಿಸಲಾಗಿದೆ",
      cancelled: "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
      orderId: "ಆರ್ಡರ್ ಐಡಿ",
      customer: "ಗ್ರಾಹಕ",
      product: "ಉತ್ಪನ್ನ",
      quantity: "ಪ್ರಮಾಣ",
      price: "ಬೆಲೆ",
      status: "ಸ್ಥಿತಿ",
      date: "ಆರ್ಡರ್ ದಿನಾಂಕ",
      actions: "ಕ್ರಿಯೆಗಳು",
      total: "ಒಟ್ಟು",
      viewDetails: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
      updateStatus: "ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಿ",
      noOrders: "ಈ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
      platform: "ಪ್ಲಾಟ್ಫಾರ್ಮ್",
      contact: "ಸಂಪರ್ಕ",
      address: "ವಿತರಣಾ ವಿಳಾಸ",
      markShipped: "ಕಳುಹಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      markDelivered: "ವಿತರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      earnings: "ಒಟ್ಟು ಗಳಿಕೆ"
    }
  };
  const t = translations[language];

  // --- NEW: Fetch sales orders from the backend ---
  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        setLoading(true);
        const response = await API.get('/api/orders/sales');
        setOrders(response.data);
        setError('');
      } catch (err) {
        setError("Failed to fetch orders.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  // --- NEW: Function to update an order's status ---
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const response = await API.put(`/api/orders/${orderId}/status`, { status: newStatus });
      // Update the order in our local state to reflect the change instantly
      setOrders(prevOrders => 
        prevOrders.map(order => order.id === orderId ? response.data : order)
      );
    } catch (err) {
      alert(`Failed to update status.`);
      console.error(err);
    }
  };

  // --- HELPER FUNCTIONS ---
  const getStatusColor = (status) => { /* ... same as before ... */ };
  const getStatusText = (status) => { /* ... same as before ... */ };

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(order => order.status === filter);

  const totalEarnings = orders
    .filter(order => order.status === 'completed') // Use 'completed' as defined in the backend
    .reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);

  // --- JSX with loading/error states and real data ---
  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {/* Stats Summary - Remains mostly the same but uses real data */}
        <div className="stats-summary">
            {/* ... Your existing stat cards JSX ... */}
        </div>
        
        {/* Filters Section - Remains the same */}
        <div className="filters-section">
            {/* ... Your existing filters JSX ... */}
        </div>

        {/* Orders List */}
        <div className="orders-list">
          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : filteredOrders.length === 0 ? (
            <div className="no-orders">{t.noOrders}</div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <h3>{t.orderId}: {order.id}</h3>
                  <span className="order-date">
                    <i className="fas fa-calendar"></i> {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                  <span className="status-badge" style={{ backgroundColor: getStatusColor(order.status) }}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                
                <div className="order-details">
                  {/* Note: The backend doesn't provide detailed customer info yet, so we'll show what we have */}
                  <div className="customer-info">
                    <h4>{t.customer} ID: {order.userId}</h4>
                  </div>
                  
                  <div className="products-list">
                    <h4>{t.product}:</h4>
                    {order.OrderItems && order.OrderItems.map(item => (
                      <div key={item.id} className="product-item">
                        <div className="product-details">
                          <h5>{item.Product ? item.Product.name : 'Product Name Missing'}</h5>
                          <p>{t.quantity}: {item.quantity} × ₹{item.price}</p>
                        </div>
                        <div className="product-total">
                          ₹{item.quantity * item.price}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-summary">
                    <div className="summary-row final-amount">
                      <span>{t.total}:</span>
                      <span>₹{order.totalAmount}</span>
                    </div>
                  </div>
                </div>

                <div className="order-actions">
                  {/* --- UPDATED: Buttons now call handleUpdateStatus --- */}
                  {order.status === 'confirmed' && (
                    <button className="btn-primary" onClick={() => handleUpdateStatus(order.id, 'shipped')}>
                      {t.markShipped}
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <button className="btn-primary" onClick={() => handleUpdateStatus(order.id, 'delivered')}>
                      {t.markDelivered}
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;