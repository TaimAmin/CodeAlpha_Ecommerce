setupNav();

async function loadCart() {
  const data = await apiGet('/cart');
  const container = document.getElementById('cart-items');

  if (!data.items || data.items.length === 0) {
    container.innerHTML = '<p class="empty-msg">Cart khali hai</p>';
    document.getElementById('total-box').innerHTML = '';
    document.getElementById('checkout-btn').style.display = 'none';
    return;
  }

  let total = 0;
  container.innerHTML = data.items.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <img src="${item.image_url}">
          <div>
            <h3>${item.name}</h3>
            <p class="price">Rs ${item.price}</p>
          </div>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, ${item.quantity - 1})">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${item.id}, ${item.quantity + 1})">+</button>
          <button class="danger" onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('total-box').innerHTML = `Total: Rs ${total}`;
}

async function changeQty(cartId, newQty) {
  if (newQty < 1) return removeItem(cartId);
  await apiPut('/cart/' + cartId, { quantity: newQty });
  loadCart();
}

async function removeItem(cartId) {
  await apiDelete('/cart/' + cartId);
  loadCart();
}

document.getElementById('checkout-btn').addEventListener('click', async () => {
  const res = await apiPost('/orders', {});
  const msg = document.getElementById('msg');
  if (res.status === 400) {
    msg.innerHTML = `<span class="error">${res.body.error}</span>`;
  } else {
    msg.innerHTML = '<span class="success">Order place ho gaya! "My Orders" mein dekho.</span>';
    loadCart();
  }
});

loadCart();