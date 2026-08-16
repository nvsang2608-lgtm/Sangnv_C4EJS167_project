let editingPhone = null;

document.addEventListener('DOMContentLoaded', function () {
  renderCustomerTable(getClients());

  document.getElementById('searchInput').addEventListener('input', function () {
    const keyword = this.value.trim().toLowerCase();
    const filtered = getClients().filter(function (c) {
      return c.hoTen.toLowerCase().includes(keyword) || c.phone.includes(keyword);
    });
    renderCustomerTable(filtered);
  });

  document.getElementById('btnAddCustomer').addEventListener('click', function () {
    openModal();
  });

  document.getElementById('customerForm').addEventListener('submit', function (e) {
    e.preventDefault();
    saveCustomerFromForm();
  });

  document.getElementById('btnCloseModal').addEventListener('click', closeModal);
  document.getElementById('btnCancelModal').addEventListener('click', closeModal);
});

function getClients() {
  return users.filter(function (u) {
    return u.role === 'client';
  });
}

function renderCustomerTable(list) {
  const tbody = document.getElementById('customerTableBody');
  const emptyState = document.getElementById('emptyState');
  const totalCount = document.getElementById('totalCount');

  tbody.innerHTML = '';
  totalCount.textContent = 'Tổng: ' + getClients().length + ' khách hàng';

  if (list.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  list.forEach(function (customer) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="px-4 py-3 text-sm font-medium text-gray-900">${customer.hoTen}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${customer.phone}</td>
      <td class="px-4 py-3 text-right text-sm space-x-3">
        <button onclick="openModal('${customer.phone}')" class="text-sky-600 hover:text-sky-800 font-medium">Sửa</button>
        <button onclick="xoaKhachHang('${customer.phone}')" class="text-red-600 hover:text-red-800 font-medium">Xóa</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function openModal(phone) {
  const modal = document.getElementById('customerModal');
  const form = document.getElementById('customerForm');
  const title = document.getElementById('modalTitle');

  form.reset();

  if (phone) {
    editingPhone = phone;
    const customer = users.find(function (u) { return u.phone === phone; });
    title.textContent = 'Sửa thông tin khách hàng';
    document.getElementById('inputHoTen').value = customer.hoTen;
    document.getElementById('inputPhone').value = customer.phone;
    document.getElementById('inputPassword').value = customer.password;
  } else {
    editingPhone = null;
    title.textContent = 'Thêm khách hàng mới';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('customerModal').classList.add('hidden');
  editingPhone = null;
}

function saveCustomerFromForm() {
  const hoTen = document.getElementById('inputHoTen').value.trim();
  const phone = document.getElementById('inputPhone').value.trim();
  const password = document.getElementById('inputPassword').value.trim();

  if (!hoTen || !phone || !password) {
    alert('Vui lòng điền đầy đủ thông tin.');
    return;
  }

  const trung = users.find(function (u) {
    return u.phone === phone && u.phone !== editingPhone;
  });
  if (trung) {
    alert('Số điện thoại này đã thuộc về người dùng khác.');
    return;
  }

  if (editingPhone) {
    const customer = users.find(function (u) { return u.phone === editingPhone; });
    customer.hoTen = hoTen;
    customer.phone = phone;
    customer.password = password;
  } else {
    users.push({ hoTen: hoTen, phone: phone, password: password, role: 'client' });
  }

  saveUsers();
  renderCustomerTable(getClients());
  closeModal();
}

function xoaKhachHang(phone) {
  if (!confirm('Bạn có chắc muốn xóa khách hàng này?')) return;

  users = users.filter(function (u) { return u.phone !== phone; });
  saveUsers();
  renderCustomerTable(getClients());
}
