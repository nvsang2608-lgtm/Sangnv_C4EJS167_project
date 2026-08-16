document.addEventListener('DOMContentLoaded', function () {

  const registerForm = document.querySelector('form');
  if (!registerForm) return;

  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const inputs = registerForm.querySelectorAll('input');
    const hoTen = inputs[0].value.trim();
    const phone = inputs[1].value.trim();
    const password = inputs[2].value.trim();
    const confirmPassword = inputs[3].value.trim();

    if (!hoTen || !phone || !password || !confirmPassword) {
      alert('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Mật khẩu xác nhận không khớp.');
      return;
    }

    if (password.length < 6) {
      alert('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    const daTonTai = users.find(function (u) {
      return u.phone === phone;
    });

    if (daTonTai) {
      alert('Số điện thoại này đã được đăng ký.');
      return;
    }

    const userMoi = {
      hoTen: hoTen,
      phone: phone,
      password: password,
      role: 'client'
    };

    users.push(userMoi);
    saveUsers();

    alert('Đăng ký thành công! Vui lòng đăng nhập.');

    window.location.href = '/Sangnv_C4EJS167_Project/login.html';
  });

});
