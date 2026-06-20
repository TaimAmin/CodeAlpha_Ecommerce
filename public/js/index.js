setupNav();

async function loadProducts() {
  const data = await apiGet('/products');
  const grid = document.getElementById('product-grid');

  if (data.products.length === 0) {
    grid.innerHTML = '<p class="empty-msg">Koi product nahi mila</p>';
    return;
  }

  grid.innerHTML = data.products.map(p => `
    <a href="/product.html?id=${p.id}" class="card" style="text-decoration:none; color:inherit;">
      <img src="${p.image_url}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">Rs ${p.price}</p>
      </div>
    </a>
  `).join('');
}

loadProducts();