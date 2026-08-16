document.addEventListener('DOMContentLoaded', function () {

  const togglePasswordBtn = document.getElementById('togglePassword');
  const eyeSlashIcon = document.getElementById('mama');
  const passwordInput = document.getElementById('password');

  if (togglePasswordBtn && eyeSlashIcon && passwordInput) {
    togglePasswordBtn.addEventListener('click', function () {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePasswordBtn.classList.toggle('hidden', isPassword);
      eyeSlashIcon.classList.toggle('hidden', !isPassword);
    });

    eyeSlashIcon.addEventListener('click', function () {
      passwordInput.type = 'password';
      eyeSlashIcon.classList.add('hidden');
      togglePasswordBtn.classList.remove('hidden');
    });
  }

  const loginForm = document.querySelector('form');

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const phoneInput = loginForm.querySelector('input[name="phonenumber"]');
      const passInput = loginForm.querySelector('input[name="password"]');

      const phone = phoneInput.value.trim();
      const password = passInput.value.trim();

      if (!phone || !password) {
        alert('Vui lòng nhập đầy đủ số điện thoại và mật khẩu.');
        return;
      }

      const user = users.find(function (u) {
        return u.phone === phone && u.password === password;
      });

      if (!user) {
        alert('Sai số điện thoại hoặc mật khẩu.');
        return;
      }

      localStorage.setItem('currentUser', JSON.stringify(user));

      redirectByRole(user.role);
    });
  }

  const ROUTES = {
    admin: '/Sangnv_C4EJS167_Project/customer-list.html',
    client: '/Sangnv_C4EJS167_Project/my-pets.html'
  };

  function redirectByRole(role) {
    switch (role) {
      case 'admin':
        window.location.href = ROUTES.admin;
        break;
      case 'client':
        window.location.href = ROUTES.client;
        break;
      default:
        window.location.href = '/Sangnv_C4EJS167_Project/login.html';
    }
  }

});
