setupNav();

document.getElementById('login-btn').addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await apiPost('/auth/login', { email, password });

  if (res.status === 200) {
    window.location.href = '/index.html';
  } else {
    document.getElementById('error').innerText = res.body.error;
  }
});