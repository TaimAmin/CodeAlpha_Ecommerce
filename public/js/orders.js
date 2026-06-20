setupNav();

async function loadOrders() {
  const data = await apiGet('/orders');
  const container = document.getElementById('orders-list');

  if (!data.orders || data.orders.length === 0) {
    container.innerHTML = '<p class="empty-msg">Koi order nahi hai abhi tak</p>';
    return;
  }

  container.innerHTML = data.orders.map(order => `
    <div class="order-card" style="flex-direction:column; align-items:flex-start;">
      <div style="display:flex; justify-content:space-between; width:100%;">
        <strong>Order #${order.id}</strong>
        <span class="price">Rs ${order.total}</span>
      </div>
      <p style="color:var(--muted); font-size:13px; margin:6px 0;">Status: ${order.status} | ${new Date(order.created_at).toLocaleString()}</p>
      <ul style="margin-top:8px; padding-left:18px;">
        ${order.items.map(i => `<li>${i.name} x ${i.quantity} — Rs ${i.price * i.quantity}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

loadOrders();