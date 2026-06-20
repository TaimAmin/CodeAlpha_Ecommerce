const API = '/api';

async function apiGet(url) {
  const res = await fetch(API + url);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error');
  return data;
}

async function apiPost(url, data) {
  const res = await fetch(API + url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return { status: res.status, body: await res.json() };
}

async function apiPut(url, data) {
  const res = await fetch(API + url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return { status: res.status, body: await res.json() };
}

async function apiDelete(url) {
  const res = await fetch(API + url, { method: 'DELETE' });
  return res.json();
}

async function setupNav() {
  const navLinks = document.getElementById('nav-links');
  try {
    const data = await apiGet('/auth/me');
    navLinks.innerHTML = `
      <a href="/index.html">Home</a>
      <a href="/cart.html">Cart</a>
      <a href="/orders.html">My Orders</a>
      <span>Hi, ${data.user.name}</span>
      <a href="#" id="logout-link">Logout</a>
    `;
    document.getElementById('logout-link').addEventListener('click', async (e) => {
      e.preventDefault();
      await apiPost('/auth/logout', {});
      window.location.href = '/login.html';
    });
  } catch (e) {
    navLinks.innerHTML = `
      <a href="/index.html">Home</a>
      <a href="/login.html">Login</a>
      <a href="/register.html">Register</a>
    `;
  }
}