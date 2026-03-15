import { useEffect, useState } from 'react';
import './App.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

function App() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchOrders() {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(`${BACKEND_URL}/orders`);
      if (!res.ok) {
        throw new Error('Failed to fetch orders');
      }
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      setError(err.message || 'Error loading orders');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  async function updateStatus(id, status) {
    try {
      await fetch(`${BACKEND_URL}/orders/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Café Kitchen Dashboard</h1>
        <button onClick={fetchOrders} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </header>

      {error && <div className="error">{error}</div>}

      <main>
        {orders.length === 0 && !loading && <p>No orders yet.</p>}
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h2>Table {order.table}</h2>
                  {order.orderNumber && (
                    <div className="order-number">Order #{order.orderNumber}</div>
                  )}
                </div>
                <span className={`status status-${order.status}`}>
                  {order.status}
                </span>
              </div>
              <ul className="items-list">
                {order.items.map((item, idx) => (
                  <li key={idx}>• {item.qty} {item.name}</li>
                ))}
              </ul>
              {typeof order.total === 'number' && (
                <div className="order-total">Total: ₹{order.total}</div>
              )}
              <div className="actions">
                <button
                  onClick={() => updateStatus(order._id, 'in_progress')}
                  disabled={order.status === 'in_progress' || order.status === 'completed'}
                >
                  Mark In Progress
                </button>
                <button
                  onClick={() => updateStatus(order._id, 'completed')}
                  disabled={order.status === 'completed'}
                >
                  Mark Completed
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
