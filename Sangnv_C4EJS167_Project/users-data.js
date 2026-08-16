let users = [
  { hoTen: "Nguyễn Văn Sang", phone: "0902522812", password: "admin123", role: "admin" },
  { hoTen: "Nguyễn Thanh Thảo", phone: "0906083384", password: "123456", role: "client" }
];

function loadUsers() {
  const saved = localStorage.getItem('usersArray');
  if (saved) {
    users = JSON.parse(saved);
  }
}

function saveUsers() {
  localStorage.setItem('usersArray', JSON.stringify(users));
}

loadUsers();
