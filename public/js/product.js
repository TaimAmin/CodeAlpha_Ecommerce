setupNav();

const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

async function loadProduct() {
  const data = await apiGet('/products/' + productId);
  const p = data.product;

  document.getElementById('product-detail').innerHTML = `
    <div style="display:flex; gap:30px; flex-wrap:wrap;">
      <img src="${p.image_url}" style="width:320px; border-radius:10px;">
      <div style="flex:1; min-width:250px;">
        <h2>${p.name}</h2>
        <p style="color:var(--muted); margin:10px 0;">${p.description}</p>
        <p class="price" style="font-size:24px; margin-bottom:16px;">Rs ${p.price}</p>
        <p style="margin-bottom:16px;">In stock: ${p.stock}</p>
        <input type="number" id="qty" value="1" min="1" style="width:80px; display:inline-block;">
        <button id="add-btn">Add to Cart</button>
        <p id="msg" style="margin-top:10px;"></p>
      </div>
    </div>
  `;

  document.getElementById('add-btn').addEventListener('click', async () => {
    const qty = parseInt(document.getElementById('qty').value);
    const res = await apiPost('/cart', { productId: p.id, quantity: qty });
    const msg = document.getElementById('msg');
    if (res.status === 401) {
      msg.innerHTML = '<span class="error">Pehle login karo</span>';
    } else {
      msg.innerHTML = '<span class="success">Cart mein add ho gaya!</span>';
    }
  });
}

loadProduct();