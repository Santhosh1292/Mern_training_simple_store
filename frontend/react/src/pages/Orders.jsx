const ORDERS = [
  {
    id: "#10234",
    customer: "Aisha Khan",
    total: 289.95,
    status: "Shipped",
    date: "2026-07-01",
    items: 3,
  },
  {
    id: "#10235",
    customer: "David Lee",
    total: 179.5,
    status: "Processing",
    date: "2026-07-03",
    items: 2,
  },
  {
    id: "#10236",
    customer: "Maya Patel",
    total: 512.0,
    status: "Delivered",
    date: "2026-06-29",
    items: 5,
  },
];

export default function Orders() {
  return (
    <section className="page-panel">
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders</h1>
          <p className="page-description">Review recent orders, track fulfillment, and monitor order status in one place.</p>
        </div>
      </div>

      <div className="order-list">
        {ORDERS.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <h3 className="card-title">Order {order.id}</h3>
                <p className="card-meta">{order.customer} · {order.items} items</p>
              </div>
              <span className={`status-pill status-${order.status.toLowerCase()}`}>{order.status}</span>
            </div>
            <div className="order-meta">
              <p>Total: ${order.total.toFixed(2)}</p>
              <p>Placed: {order.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
