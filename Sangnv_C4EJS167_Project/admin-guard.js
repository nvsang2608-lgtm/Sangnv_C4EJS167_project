(function () {
  const currentUserStr = localStorage.getItem('currentUser');

  if (!currentUserStr) {
    alert('Vui lòng đăng nhập để truy cập trang này.');
    window.location.href = '/Sangnv_C4EJS167_Project/login.html';
    return;
  }

  const currentUser = JSON.parse(currentUserStr);

  if (currentUser.role !== 'admin') {
    alert('Bạn không có quyền truy cập trang này.');
    window.location.href = '/Sangnv_C4EJS167_Project/login.html';
    return;
  }

  window.currentAdmin = currentUser;
})();
