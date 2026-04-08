// 1. DATA AWAL
let books = [
  {
    id: 1,
    title: 'Seporsi Mie Ayam Sebelum Mati',
    author: 'Brian Khrisna *Gambar cover buku hanya untuk keperluan edukasi',
    img: 'mieayam.jpeg',
    category: 'Fiksi',
  },
  {
    id: 2,
    title: '3726 mdpl',
    author: 'Nurwina Sari *Gambar cover buku hanya untuk keperluan edukasi',
    img: '3726mdpl.jpg',
    category: 'Petualangan',
  },
  {
    id: 3,
    title: 'Bandung After Rain',
    author: 'Wulan Nur Amalia *Gambar cover buku hanya untuk keperluan edukasi',
    img: 'bandung.jpeg',
    category: 'Romance',
  },
  {
    id: 4,
    title: 'Sisi Tergelap Surga',
    author: 'Brian Khrisna *Gambar cover buku hanya untuk keperluan edukasi',
    img: 'tergelap.jpeg',
    category: 'Fiksi',
  },
  {
    id: 5,
    title: 'Bandung Menjelang Pagi',
    author: 'Brian Khrisna *Gambar cover buku hanya untuk keperluan edukasi',
    img: 'subuh.png',
    category: 'Romance',
  },
  {
    id: 6,
    title: '0 mdpl',
    author: 'Nurwina Sari *Gambar cover buku hanya untuk keperluan edukasi',
    img: '0mdpl.jpg',
    category: 'Petualangan',
  },
  {
    id: 7,
    title: 'Untukmu, Yang (Tak Sempat) Kumiliki',
    author: 'Coretan Lena *Gambar cover buku hanya untuk keperluan edukasi',
    img: 'hujan.jpg',
    category: 'Puisi',
  },
  {
    id: 8,
    title: 'Aku Kalah Dengan Orang Barumu',
    author: 'Coretan Lena *Gambar cover buku hanya untuk keperluan edukasi',
    img: 'galau.jpg',
    category: 'Puisi',
  },
];

// 2. DARK MODE LOGIC
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

// Cek local storage untuk tema sebelumnya
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  if (themeIcon) themeIcon.setAttribute('data-lucide', 'sun');
}

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');

  // Ganti ikon
  if (isDark) {
    themeIcon?.setAttribute('data-lucide', 'sun');
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon?.setAttribute('data-lucide', 'moon');
    localStorage.setItem('theme', 'light');
  }

  // Refresh Lucide Icons
  // @ts-ignore
  if (window.lucide) window.lucide.createIcons();
});

// 3. DYNAMIC LIST (DOM Manipulation)
const bookGrid = document.getElementById('bookGrid');
const bookSelect = document.getElementById('bookSelect');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');

function renderBooks(data = books) {
  if (!bookGrid || !bookSelect) return;

  bookGrid.innerHTML = '';

  // Update Select Option (selalu dari data asli agar lengkap)
  bookSelect.innerHTML = '<option value="">-- Pilih Buku --</option>';
  books.forEach((book) => {
    const option = document.createElement('option');
    option.value = book.title;
    option.textContent = book.title;
    bookSelect.appendChild(option);
  });

  if (data.length === 0) {
    bookGrid.innerHTML = `
      <div class="no-results">
        <i data-lucide="search-x"></i>
        <p>Buku tidak ditemukan...</p>
      </div>
    `;
  } else {
    data.forEach((book) => {
      // Pisahkan nama penulis dan disclaimer
      const [authorName, disclaimer] = book.author.split(' *');

      // Render ke Grid
      const card = document.createElement('div');
      card.className = 'book-card';
      card.innerHTML = `
        <div class="book-badge">${book.category || 'Umum'}</div>
        <img src="${book.img}" class="book-img" alt="${book.title}">
        <div class="book-info">
          <h3>${book.title}</h3>
          <p>
            <span>${authorName}</span>
            ${disclaimer ? `<span class="book-disclaimer">*${disclaimer}</span>` : ''}
          </p>
          <button class="btn-delete" onclick="window.deleteBook(${book.id})">Hapus</button>
        </div>
      `;
      bookGrid.appendChild(card);
    });
  }

  // @ts-ignore
  if (window.lucide) window.lucide.createIcons();
}

// Fitur Search & Filter
function handleSearchFilter() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === '' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  renderBooks(filtered);
}

searchInput?.addEventListener('input', handleSearchFilter);
filterCategory?.addEventListener('change', handleSearchFilter);

// Global function agar bisa dipanggil dari HTML string
// @ts-ignore
window.deleteBook = (id) => {
  books = books.filter((b) => b.id !== id);
  handleSearchFilter(); // Re-filter setelah hapus
};

// Tambah Buku Baru
const addBookBtn = document.getElementById('addBookBtn');
const newTitle = document.getElementById('newBookTitle');
const newAuthor = document.getElementById('newBookAuthor');
const newCategory = document.getElementById('newBookCategory');

addBookBtn?.addEventListener('click', () => {
  if (newTitle.value && newAuthor.value) {
    const newBook = {
      id: Date.now(),
      title: newTitle.value,
      author: `${newAuthor.value} *Gambar cover buku hanya untuk keperluan edukasi`,
      img: `https://picsum.photos/seed/${Date.now()}/400/300`,
      category: newCategory.value || 'Umum',
    };
    books.unshift(newBook);
    handleSearchFilter(); // Re-render dengan filter yang aktif
    newTitle.value = '';
    newAuthor.value = '';
    newCategory.value = 'Fiksi';
  } else {
    alert('Mohon isi judul dan penulis!');
  }
});

// 4. FORM VALIDATION
const borrowForm = document.getElementById('borrowForm');
const inputs = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  book: document.getElementById('bookSelect'),
  agree: document.getElementById('agree'),
};

const errors = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  phone: document.getElementById('phoneError'),
  book: document.getElementById('bookError'),
};

borrowForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  // Reset Errors
  Object.values(errors).forEach((el) => {
    if (el) el.textContent = '';
  });

  // Validasi Nama
  if (!inputs.name.value.trim()) {
    if (errors.name) errors.name.textContent = 'Nama wajib diisi!';
    isValid = false;
  }

  // Validasi Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(inputs.email.value)) {
    if (errors.email) errors.email.textContent = 'Format email tidak valid!';
    isValid = false;
  }

  // Validasi Nomor Telepon (Angka Positif)
  if (!inputs.phone.value || Number(inputs.phone.value) <= 0) {
    if (errors.phone) errors.phone.textContent = 'Nomor telepon harus angka positif!';
    isValid = false;
  }

  // Validasi Select Buku
  if (!inputs.book.value) {
    if (errors.book) errors.book.textContent = 'Pilih buku yang ingin dipinjam!';
    isValid = false;
  }

  // Validasi Checkbox
  if (!inputs.agree.checked) {
    alert('Anda harus menyetujui syarat dan ketentuan!');
    isValid = false;
  }

  if (isValid) {
    alert('Permohonan peminjaman berhasil dikirim!');
    borrowForm.reset();
  }
});

// 5. INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
  renderBooks();
  // @ts-ignore
  if (window.lucide) window.lucide.createIcons();
});
