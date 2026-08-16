let pets = [];
let editingPetId = null;

function loadPets() {
  const saved = localStorage.getItem('petsArray');
  pets = saved ? JSON.parse(saved) : [];
}

function savePets() {
  localStorage.setItem('petsArray', JSON.stringify(pets));
}

document.addEventListener('DOMContentLoaded', function () {
  loadPets();
  renderMyPets();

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

function getMyPets() {
  return pets.filter(function (p) {
    return p.sdt === currentUser.phone;
  });
}

function renderMyPets() {
  const myPets = getMyPets();
  const tbody = document.getElementById('petTableBody');
  const emptyState = document.getElementById('emptyState');

  tbody.innerHTML = '';

  if (myPets.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  myPets.forEach(function (pet) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="px-4 py-3 text-sm font-medium text-gray-900">${pet.ten}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.loai}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.giong}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.tuoi}</td>
      <td class="px-4 py-3 text-sm text-gray-500">${pet.sucKhoe || ''}</td>
      <td class="px-4 py-3 text-sm text-gray-500 whitespace-pre-line">${pet.lichSuTiem || ''}</td>
      <td class="px-4 py-3 text-right text-sm">
        <button onclick="openPetModal(${pet.id})" class="text-sky-600 hover:text-sky-800 font-medium">Sửa</button>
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
    const pet = pets.find(function (p) { return p.id === id; });
    if (!pet || pet.sdt !== currentUser.phone) {
      alert('Bạn không có quyền sửa thú cưng này.');
      return;
    }
    editingPetId = id;
    title.textContent = 'Sửa thông tin thú cưng';
    document.getElementById('petTen').value = pet.ten;
    document.getElementById('petLoai').value = pet.loai;
    document.getElementById('petGiong').value = pet.giong;
    document.getElementById('petTuoi').value = pet.tuoi;
    document.getElementById('petSucKhoe').value = pet.sucKhoe || 'Khỏe mạnh';
    document.getElementById('petLichSuTiem').value = pet.lichSuTiem || '';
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

  if (!ten || !loai) {
    alert('Vui lòng điền đầy đủ Tên và Loài.');
    return;
  }

  if (editingPetId) {
    const pet = pets.find(function (p) { return p.id === editingPetId; });
    if (!pet || pet.sdt !== currentUser.phone) {
      alert('Bạn không có quyền sửa thú cưng này.');
      return;
    }
    pet.ten = ten;
    pet.loai = loai;
    pet.giong = giong;
    pet.tuoi = tuoi;
    pet.sucKhoe = sucKhoe;
    pet.lichSuTiem = lichSuTiem;
  } else {
    const newId = pets.length > 0 ? pets[pets.length - 1].id + 1 : 1;
    pets.push({
      id: newId,
      ten: ten,
      loai: loai,
      giong: giong,
      tuoi: tuoi,
      sucKhoe: sucKhoe,
      lichSuTiem: lichSuTiem,
      chuNuoi: currentUser.hoTen || currentUser.phone,
      sdt: currentUser.phone
    });
  }

  savePets();
  renderMyPets();
  closePetModal();
}
