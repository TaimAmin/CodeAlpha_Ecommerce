setupNav();

document.getElementById('register-btn').addEventListener('click', async () => {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await apiPost('/auth/register', { name, email, password });

  if (res.status === 200) {
    window.location.href = '/index.html';
  } else {
    document.getElementById('error').innerText = res.body.error;
  }
});