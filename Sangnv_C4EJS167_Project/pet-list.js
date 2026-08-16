let pets = [
  { id: 1, ten: "Milu", loai: "Chó", giong: "Poodle", tuoi: 2, sucKhoe: "Khỏe mạnh", lichSuTiem: "Dại - 12/03/2025", chuNuoi: "Nguyễn Văn A", sdt: "0912345678" },
  { id: 2, ten: "Mèo Mun", loai: "Mèo", giong: "Mèo ta", tuoi: 1, sucKhoe: "Khỏe mạnh", lichSuTiem: "", chuNuoi: "Trần Thị B", sdt: "0987654321" },
  { id: 3, ten: "Bông", loai: "Chó", giong: "Corgi", tuoi: 3, sucKhoe: "Cần theo dõi", lichSuTiem: "5 bệnh - 01/06/2025", chuNuoi: "Lê Văn C", sdt: "0909111222" }
];

let editingPetId = null;

function loadPets() {
  const saved = localStorage.getItem('petsArray');
  if (saved) pets = JSON.parse(saved);
}

function savePets() {
  localStorage.setItem('petsArray', JSON.stringify(pets));
}

loadPets();

document.addEventListener('DOMContentLoaded', function () {
  renderPetTable(pets);

  document.querySelector('input[placeholder*="Tìm theo"]').addEventListener('input', function () {
    const keyword = this.value.trim().toLowerCase();
    const filtered = pets.filter(function (p) {
      return p.ten.toLowerCase().includes(keyword) || p.chuNuoi.toLowerCase().includes(keyword);
    });
    renderPetTable(filtered);
  });

  document.getElementById('btnAddPet').addEventListener('click', function () {
    openPetModal();
  });

  document.getElementById('petForm').addEventListener('submit', function (e) {
    e.preventDefault();
    savePetFromForm();
  });

  document.getElementById('btnClosePetModal').addEventListener('click', closePetModal);
  document.getElementById('btnCancelPetModal').addEventListener('click', closePetModal);
});

function renderPetTable(list) {
  const tbody = document.getElementById('petTableBody');
  const emptyState = document.getElementById('emptyState');

  tbody.innerHTML = '';

  if (list.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  list.forEach(function (pet) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="px-4 py-3 text-sm font-medium text-gray-900">${pet.ten}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.loai}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.giong}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.tuoi}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.sucKhoe || ''}</td>
      <td class="px-4 py-3 text-sm text-gray-500 whitespace-pre-line">${pet.lichSuTiem || ''}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.chuNuoi}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.sdt}</td>
      <td class="px-4 py-3 text-right text-sm space-x-3">
        <button onclick="openPetModal(${pet.id})" class="text-sky-600 hover:text-sky-800 font-medium">Sửa</button>
        <button onclick="xoaThuCung(${pet.id})" class="text-red-600 hover:text-red-800 font-medium">Xóa</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function openPetModal(id) {
  const modal = document.getElementById('petModal');
  const form = document.getElementById('petForm');
  const title = document.getElementById('petModalTitle');
  form.reset();

  if (id) {
    editingPetId = id;
    const pet = pets.find(function (p) { return p.id === id; });
    title.textContent = 'Sửa thông tin thú cưng';
    document.getElementById('petTen').value = pet.ten;
    document.getElementById('petLoai').value = pet.loai;
    document.getElementById('petGiong').value = pet.giong;
    document.getElementById('petTuoi').value = pet.tuoi;
    document.getElementById('petSucKhoe').value = pet.sucKhoe || 'Khỏe mạnh';
    document.getElementById('petLichSuTiem').value = pet.lichSuTiem || '';
    document.getElementById('petChuNuoi').value = pet.chuNuoi;
    document.getElementById('petSdt').value = pet.sdt;
  } else {
    editingPetId = null;
    title.textContent = 'Thêm thú cưng mới';
  }

  modal.classList.remove('hidden');
}

function closePetModal() {
  document.getElementById('petModal').classList.add('hidden');
  editingPetId = null;
}

function savePetFromForm() {
  const ten = document.getElementById('petTen').value.trim();
  const loai = document.getElementById('petLoai').value.trim();
  const giong = document.getElementById('petGiong').value.trim();
  const tuoi = document.getElementById('petTuoi').value.trim();
  const sucKhoe = document.getElementById('petSucKhoe').value;
  const lichSuTiem = document.getElementById('petLichSuTiem').value.trim();
  const chuNuoi = document.getElementById('petChuNuoi').value.trim();
  const sdt = document.getElementById('petSdt').value.trim();

  if (!ten || !loai || !chuNuoi || !sdt) {
    alert('Vui lòng điền đầy đủ các trường bắt buộc.');
    return;
  }

  if (editingPetId) {
    const pet = pets.find(function (p) { return p.id === editingPetId; });
    pet.ten = ten; pet.loai = loai; pet.giong = giong; pet.tuoi = tuoi;
    pet.sucKhoe = sucKhoe; pet.lichSuTiem = lichSuTiem;
    pet.chuNuoi = chuNuoi; pet.sdt = sdt;
  } else {
    const newId = pets.length > 0 ? pets[pets.length - 1].id + 1 : 1;
    pets.push({
      id: newId, ten: ten, loai: loai, giong: giong, tuoi: tuoi,
      sucKhoe: sucKhoe, lichSuTiem: lichSuTiem, chuNuoi: chuNuoi, sdt: sdt
    });
  }

  savePets();
  renderPetTable(pets);
  closePetModal();
}

function xoaThuCung(id) {
  if (!confirm('Bạn có chắc muốn xóa thú cưng này?')) return;
  pets = pets.filter(function (p) { return p.id !== id; });
  savePets();
  renderPetTable(pets);
}
