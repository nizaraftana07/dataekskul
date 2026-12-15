const STORAGE_KEY = 'portal_ekskul_data_v1';
const SESSION_KEY = 'portal_ekskul_session_v1';

const DEMO_USERS = {
  siswa: { username: 'siswa', password: 'siswa123', role: 'siswa', label: 'Siswa' },
  admin: { username: 'admin', password: 'admin123', role: 'admin', label: 'Admin' }
};

const DEFAULT_EKSKUL = [
  {
    id: 'eks-1',
    nama: 'Pramuka',
    kategori: 'Sosial',
    hari: 'Jumat',
    waktu: '14:00 - 16:30 WIB',
    tempat: 'Lapangan Utama Sekolah',
    pembina: 'Pak Budi Santoso',
    kuota: 120,
    status: 'Aktif',
    deskripsi: 'Kegiatan kepramukaan wajib dan pengembangan kepemimpinan, baris-berbaris, tali-temali, serta kegiatan alam terbuka.'
  },
  {
    id: 'eks-2',
    nama: 'Basket',
    kategori: 'Olahraga',
    hari: 'Selasa & Kamis',
    waktu: '15:30 - 17:30 WIB',
    tempat: 'Lapangan Basket Indoor',
    pembina: 'Coach Andi Wijaya',
    kuota: 30,
    status: 'Aktif',
    deskripsi: 'Latihan teknik dasar dribbling, shooting, strategi tim, dan persiapan turnamen antar sekolah. Wajib memakai sepatu olahraga.'
  },
  {
    id: 'eks-3',
    nama: 'Paduan Suara',
    kategori: 'Seni',
    hari: 'Rabu',
    waktu: '15:00 - 17:00 WIB',
    tempat: 'Ruang Musik Lt. 2',
    pembina: 'Ibu Sari Dewi',
    kuota: 40,
    status: 'Aktif',
    deskripsi: 'Latihan olah vokal, harmoni suara, serta persiapan pengisi acara upacara bendera dan festival seni.'
  },
  {
    id: 'eks-4',
    nama: 'KIR (Karya Ilmiah Remaja)',
    kategori: 'Akademik',
    hari: 'Senin',
    waktu: '15:00 - 16:45 WIB',
    tempat: 'Laboratorium IPA',
    pembina: 'Ibu Ratna Sari, M.Pd.',
    kuota: 25,
    status: 'Aktif',
    deskripsi: 'Pembimbingan riset ilmiah, eksperimen sains terapan, dan penulisan karya tulis untuk kompetisi olimpiade penelitian.'
  },
  {
    id: 'eks-5',
    nama: 'Robotika & Coding',
    kategori: 'Teknologi',
    hari: 'Sabtu',
    waktu: '09:00 - 11:30 WIB',
    tempat: 'Lab Komputer 1',
    pembina: 'Pak Dimas Pratama',
    kuota: 24,
    status: 'Penuh',
    deskripsi: 'Belajar pemrograman mikrokontroler, perakitan sensor robotik, dan dasar-dasar pengembangan aplikasi web.'
  },
  {
    id: 'eks-6',
    nama: 'Futsal',
    kategori: 'Olahraga',
    hari: 'Rabu & Jumat',
    waktu: '15:30 - 17:30 WIB',
    tempat: 'Lapangan Futsal Sekolah',
    pembina: 'Pak Hendra Gunawan',
    kuota: 35,
    status: 'Aktif',
    deskripsi: 'Latihan fisik, kontrol bola, kerja sama tim, dan latih tanding rutin setiap akhir bulan.'
  },
  {
    id: 'eks-7',
    nama: 'Tari Tradisional',
    kategori: 'Seni',
    hari: 'Kamis',
    waktu: '15:00 - 16:30 WIB',
    tempat: 'Aula Serbaguna',
    pembina: 'Ibu Lestari Putri',
    kuota: 28,
    status: 'Aktif',
    deskripsi: 'Pelestarian seni tari Nusantara dengan fokus pada keluwesan gerak, irama musik daerah, dan pementasan sekolah.'
  },
  {
    id: 'eks-8',
    nama: 'PMR (Palang Merah Remaja)',
    kategori: 'Sosial',
    hari: 'Selasa',
    waktu: '14:30 - 16:00 WIB',
    tempat: 'Ruang UKS & Lapangan',
    pembina: 'Ibu Maya Kusuma',
    kuota: 45,
    status: 'Aktif',
    deskripsi: 'Pelatihan pertolongan pertama pada kecelakaan (P3K), kesehatan remaja, dan kesiapsiagaan bencana di lingkungan sekolah.'
  }
];

const CATEGORY_STYLES = {
  'Olahraga': 'bg-orange-500/15 text-orange-700 border border-orange-300/50',
  'Seni': 'bg-pink-500/15 text-pink-700 border border-pink-300/50',
  'Akademik': 'bg-blue-500/15 text-blue-700 border border-blue-300/50',
  'Teknologi': 'bg-violet-500/15 text-violet-700 border border-violet-300/50',
  'Sosial': 'bg-emerald-500/15 text-emerald-700 border border-emerald-300/50'
};

const STATUS_STYLES = {
  'Aktif': { badge: 'bg-emerald-500/15 text-emerald-800 border-emerald-300/60', dot: 'bg-emerald-500', label: 'Aktif' },
  'Penuh': { badge: 'bg-amber-500/15 text-amber-800 border-amber-300/60', dot: 'bg-amber-500', label: 'Kuota Penuh' },
  'Libur': { badge: 'bg-slate-500/15 text-slate-700 border-slate-300/60', dot: 'bg-slate-400', label: 'Libur Sementara' }
};

const state = {
  session: loadSession(), // null | { username, role, label }
  loginTab: 'siswa', // 'siswa' | 'admin'
  viewMode: 'grid', // 'grid' | 'table'
  search: '',
  dayFilter: 'Semua',
  categoryFilter: 'Semua',
  ekskulList: loadInitialData(),
  pendingDeleteId: null
};

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.role === 'siswa' || parsed.role === 'admin')) return parsed;
    }
  } catch (e) {
    // Ignore storage errors
  }
  return null;
}

function saveSession(session) {
  try {
    if (session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch (e) {
    // Ignore storage errors
  }
}

function loadInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    // Ignore storage errors
  }
  return JSON.parse(JSON.stringify(DEFAULT_EKSKUL));
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ekskulList));
  } catch (e) {
    // Ignore storage errors
  }
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  msgEl.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 2800);
}

function getCurrentRole() {
  return state.session ? state.session.role : null;
}

function getFilteredList() {
  const q = state.search.trim().toLowerCase();
  return state.ekskulList.filter((item) => {
    const matchSearch = !q ||
      item.nama.toLowerCase().includes(q) ||
      item.tempat.toLowerCase().includes(q) ||
      item.pembina.toLowerCase().includes(q) ||
      item.kategori.toLowerCase().includes(q);
    const matchCategory = state.categoryFilter === 'Semua' || item.kategori === state.categoryFilter;
    const matchDay = state.dayFilter === 'Semua' || item.hari.toLowerCase().includes(state.dayFilter.toLowerCase());
    return matchSearch && matchCategory && matchDay;
  });
}

function renderLoginUI() {
  const tabSiswa = document.getElementById('login-tab-siswa');
  const tabAdmin = document.getElementById('login-tab-admin');
  if (state.loginTab === 'admin') {
    tabAdmin.className = 'py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm';
    tabSiswa.className = 'py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all text-slate-600 hover:text-slate-900';
  } else {
    tabSiswa.className = 'py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all bg-white text-emerald-700 shadow-sm';
    tabAdmin.className = 'py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all text-slate-600 hover:text-slate-900';
  }
}

function renderRoleUI() {
  const role = getCurrentRole();
  const badge = document.getElementById('user-badge');
  const badgeIcon = document.getElementById('user-badge-icon');
  const badgeLabel = document.getElementById('user-badge-label');
  const banner = document.getElementById('role-banner');
  const bannerText = document.getElementById('role-banner-text');
  const adminActions = document.getElementById('admin-quick-actions');

  if (role === 'admin') {
    badge.className = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-300/60 text-indigo-800 text-xs sm:text-sm font-semibold';
    badgeIcon.setAttribute('data-lucide', 'shield-check');
    badgeLabel.textContent = `Admin (${state.session.username})`;
    banner.className = 'border-b border-indigo-200/70 bg-indigo-500/10 text-indigo-950 backdrop-blur-md transition-colors';
    bannerText.innerHTML = '<strong>Mode Admin:</strong> Anda dapat menambah, mengedit jenis ekskul, waktu, tempat, pembina, atau menghapus data.';
    adminActions.classList.remove('hidden');
    adminActions.classList.add('flex');
  } else {
    badge.className = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-300/60 text-emerald-800 text-xs sm:text-sm font-semibold';
    badgeIcon.setAttribute('data-lucide', 'graduation-cap');
    badgeLabel.textContent = `Siswa (${state.session ? state.session.username : 'siswa'})`;
    banner.className = 'border-b border-emerald-200/70 bg-emerald-500/10 text-emerald-950 backdrop-blur-md transition-colors';
    bannerText.innerHTML = '<strong>Mode Siswa (Lihat Saja):</strong> Gunakan pencarian dan filter hari untuk melihat jadwal ekstrakurikuler yang tersedia.';
    adminActions.classList.add('hidden');
    adminActions.classList.remove('flex');
  }
}

function renderStats() {
  const list = state.ekskulList;
  document.getElementById('stat-total').textContent = list.length;
  document.getElementById('stat-aktif').textContent = list.filter(i => i.status === 'Aktif').length;
  document.getElementById('stat-kuota').textContent = list.reduce((sum, i) => sum + (Number(i.kuota) || 0), 0);
  const uniqueCategories = new Set(list.map(i => i.kategori));
  document.getElementById('stat-kategori').textContent = uniqueCategories.size;
}

function renderFilterControls() {
  document.querySelectorAll('.day-pill').forEach((btn) => {
    const isActive = btn.dataset.day === state.dayFilter;
    btn.className = isActive
      ? 'day-pill px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
      : 'day-pill px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition bg-white/60 text-slate-700 hover:bg-white border border-white/80';
  });

  const btnGrid = document.getElementById('btn-view-grid');
  const btnTable = document.getElementById('btn-view-table');
  btnGrid.className = state.viewMode === 'grid'
    ? 'px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition bg-white text-indigo-600 shadow-xs'
    : 'px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition text-slate-600 hover:text-slate-900';
  btnTable.className = state.viewMode === 'table'
    ? 'px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition bg-white text-indigo-600 shadow-xs'
    : 'px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition text-slate-600 hover:text-slate-900';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderEkskulList() {
  const container = document.getElementById('ekskul-container');
  const items = getFilteredList();
  const role = getCurrentRole();

  if (items.length === 0) {
    container.innerHTML = `
      <div class="glass-panel rounded-2xl p-10 text-center space-y-3">
        <div class="w-12 h-12 rounded-full bg-white/70 text-slate-400 flex items-center justify-center mx-auto">
          <i data-lucide="calendar-x" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-bold text-slate-800">Tidak ada jadwal yang cocok</h3>
        <p class="text-sm text-slate-600 max-w-md mx-auto">Coba ubah kata kunci pencarian atau pilih filter hari dan kategori lainnya.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  if (state.viewMode === 'grid') {
    const cardsHtml = items.map((item) => {
      const catClass = CATEGORY_STYLES[item.kategori] || 'bg-slate-100 text-slate-700';
      const statusObj = STATUS_STYLES[item.status] || STATUS_STYLES['Aktif'];
      const adminButtons = role === 'admin' ? `
        <div class="flex items-center gap-1.5 pt-3 mt-3 border-t border-white/70">
          <button data-action="edit" data-id="${escapeHtml(item.id)}" type="button" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-500/15 text-indigo-700 hover:bg-indigo-500/25 transition">
            <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
            <span>Edit</span>
          </button>
          <button data-action="delete" data-id="${escapeHtml(item.id)}" type="button" class="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-700 hover:bg-rose-500/25 transition" aria-label="Hapus ${escapeHtml(item.nama)}">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            <span>Hapus</span>
          </button>
        </div>
      ` : `
        <div class="pt-3 mt-3 border-t border-white/70">
          <button data-action="detail" data-id="${escapeHtml(item.id)}" type="button" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/75 text-slate-700 hover:bg-white border border-white/90 transition">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            <span>Lihat Detail</span>
          </button>
        </div>
      `;

      return `
        <article class="glass-card rounded-2xl transition-all p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${catClass}">${escapeHtml(item.kategori)}</span>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusObj.badge}">
                <span class="w-1.5 h-1.5 rounded-full ${statusObj.dot}"></span>
                ${escapeHtml(statusObj.label)}
              </span>
            </div>

            <h3 class="text-lg font-bold text-slate-900 mb-3 cursor-pointer hover:text-indigo-600 transition" data-action="detail" data-id="${escapeHtml(item.id)}">${escapeHtml(item.nama)}</h3>

            <div class="space-y-2 text-xs sm:text-sm text-slate-700">
              <div class="flex items-center gap-2">
                <i data-lucide="calendar" class="w-4 h-4 text-indigo-500 shrink-0"></i>
                <span class="font-medium text-slate-800">${escapeHtml(item.hari)}</span>
              </div>
              <div class="flex items-center gap-2">
                <i data-lucide="clock" class="w-4 h-4 text-indigo-500 shrink-0"></i>
                <span>${escapeHtml(item.waktu)}</span>
              </div>
              <div class="flex items-center gap-2">
                <i data-lucide="map-pin" class="w-4 h-4 text-indigo-500 shrink-0"></i>
                <span class="truncate">${escapeHtml(item.tempat)}</span>
              </div>
              <div class="flex items-center gap-2">
                <i data-lucide="user" class="w-4 h-4 text-indigo-500 shrink-0"></i>
                <span class="truncate">${escapeHtml(item.pembina)}</span>
              </div>
            </div>
          </div>
          ${adminButtons}
        </article>
      `;
    }).join('');

    container.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${cardsHtml}</div>`;
  } else {
    const rowsHtml = items.map((item) => {
      const catClass = CATEGORY_STYLES[item.kategori] || 'bg-slate-100 text-slate-700';
      const statusObj = STATUS_STYLES[item.status] || STATUS_STYLES['Aktif'];
      const actionCol = role === 'admin' ? `
        <div class="flex items-center justify-end gap-1.5">
          <button data-action="edit" data-id="${escapeHtml(item.id)}" type="button" class="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-500/15 transition" title="Edit">
            <i data-lucide="pencil" class="w-4 h-4"></i>
          </button>
          <button data-action="delete" data-id="${escapeHtml(item.id)}" type="button" class="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/15 transition" title="Hapus">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      ` : `
        <div class="flex justify-end">
          <button data-action="detail" data-id="${escapeHtml(item.id)}" type="button" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/75 text-slate-700 hover:bg-white border border-white/80 transition">Detail</button>
        </div>
      `;

      return `
        <tr class="hover:bg-white/50 transition">
          <td class="px-4 py-3.5">
            <div class="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600" data-action="detail" data-id="${escapeHtml(item.id)}">${escapeHtml(item.nama)}</div>
            <span class="inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${catClass}">${escapeHtml(item.kategori)}</span>
          </td>
          <td class="px-4 py-3.5 text-slate-800 font-medium whitespace-nowrap">${escapeHtml(item.hari)}</td>
          <td class="px-4 py-3.5 text-slate-700 whitespace-nowrap">${escapeHtml(item.waktu)}</td>
          <td class="px-4 py-3.5 text-slate-700">${escapeHtml(item.tempat)}</td>
          <td class="px-4 py-3.5 text-slate-700">${escapeHtml(item.pembina)}</td>
          <td class="px-4 py-3.5">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusObj.badge} whitespace-nowrap">
              <span class="w-1.5 h-1.5 rounded-full ${statusObj.dot}"></span>
              ${escapeHtml(statusObj.label)}
            </span>
          </td>
          <td class="px-4 py-3.5 text-right">${actionCol}</td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <div class="glass-panel rounded-2xl overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-white/50 border-b border-white/70 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <th class="px-4 py-3">Ekstrakurikuler</th>
                <th class="px-4 py-3">Hari</th>
                <th class="px-4 py-3">Waktu</th>
                <th class="px-4 py-3">Tempat</th>
                <th class="px-4 py-3">Pembina</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/60">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  lucide.createIcons();
}

function renderAll() {
  const loginView = document.getElementById('login-view');
  const appView = document.getElementById('app-view');

  if (!state.session) {
    loginView.classList.remove('hidden');
    loginView.classList.add('flex');
    appView.classList.add('hidden');
    appView.classList.remove('flex');
    renderLoginUI();
    lucide.createIcons();
    return;
  }

  loginView.classList.add('hidden');
  loginView.classList.remove('flex');
  appView.classList.remove('hidden');
  appView.classList.add('flex');

  renderRoleUI();
  renderStats();
  renderFilterControls();
  renderEkskulList();
}

// Modal Helpers
function openDetailModal(id) {
  const item = state.ekskulList.find(i => i.id === id);
  if (!item) return;

  const catBadge = document.getElementById('detail-kategori');
  catBadge.textContent = item.kategori;
  catBadge.className = `inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-1.5 ${CATEGORY_STYLES[item.kategori] || 'bg-slate-100 text-slate-700'}`;

  document.getElementById('detail-nama').textContent = item.nama;
  document.getElementById('detail-hari').textContent = item.hari;
  document.getElementById('detail-waktu').textContent = item.waktu;
  document.getElementById('detail-tempat').textContent = item.tempat;
  document.getElementById('detail-pembina').textContent = item.pembina;
  document.getElementById('detail-kuota').textContent = `${item.kuota} Siswa`;

  const statusObj = STATUS_STYLES[item.status] || STATUS_STYLES['Aktif'];
  const statusEl = document.getElementById('detail-status');
  statusEl.textContent = statusObj.label;
  statusEl.className = `font-semibold ${item.status === 'Aktif' ? 'text-emerald-600' : item.status === 'Penuh' ? 'text-amber-600' : 'text-slate-500'}`;

  document.getElementById('detail-deskripsi').textContent = item.deskripsi || 'Tidak ada deskripsi tambahan.';

  const modal = document.getElementById('detail-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function openFormModal(editId = null) {
  if (getCurrentRole() !== 'admin') return;
  const form = document.getElementById('ekskul-form');
  form.reset();

  if (editId) {
    const item = state.ekskulList.find(i => i.id === editId);
    if (!item) return;
    document.getElementById('form-modal-title').textContent = 'Edit Data Ekstrakurikuler';
    document.getElementById('field-id').value = item.id;
    document.getElementById('field-nama').value = item.nama;
    document.getElementById('field-kategori').value = item.kategori;
    document.getElementById('field-status').value = item.status;
    document.getElementById('field-hari').value = item.hari;
    document.getElementById('field-waktu').value = item.waktu;
    document.getElementById('field-tempat').value = item.tempat;
    document.getElementById('field-pembina').value = item.pembina;
    document.getElementById('field-kuota').value = item.kuota;
    document.getElementById('field-deskripsi').value = item.deskripsi || '';
  } else {
    document.getElementById('form-modal-title').textContent = 'Tambah Ekstrakurikuler Baru';
    document.getElementById('field-id').value = '';
  }

  const modal = document.getElementById('form-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeFormModal() {
  const modal = document.getElementById('form-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function openDeleteModal(id) {
  if (getCurrentRole() !== 'admin') return;
  const item = state.ekskulList.find(i => i.id === id);
  if (!item) return;
  state.pendingDeleteId = id;
  document.getElementById('delete-confirm-text').textContent = `Data ekstrakurikuler "${item.nama}" akan dihapus dari jadwal.`;
  const modal = document.getElementById('delete-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDeleteModal() {
  state.pendingDeleteId = null;
  const modal = document.getElementById('delete-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Login Event Listeners
document.getElementById('login-tab-siswa').addEventListener('click', () => {
  state.loginTab = 'siswa';
  document.getElementById('login-error').classList.add('hidden');
  renderLoginUI();
});

document.getElementById('login-tab-admin').addEventListener('click', () => {
  state.loginTab = 'admin';
  document.getElementById('login-error').classList.add('hidden');
  renderLoginUI();
});

document.getElementById('btn-demo-siswa').addEventListener('click', () => {
  state.loginTab = 'siswa';
  document.getElementById('login-username').value = DEMO_USERS.siswa.username;
  document.getElementById('login-password').value = DEMO_USERS.siswa.password;
  document.getElementById('login-error').classList.add('hidden');
  renderLoginUI();
});

document.getElementById('btn-demo-admin').addEventListener('click', () => {
  state.loginTab = 'admin';
  document.getElementById('login-username').value = DEMO_USERS.admin.username;
  document.getElementById('login-password').value = DEMO_USERS.admin.password;
  document.getElementById('login-error').classList.add('hidden');
  renderLoginUI();
});

document.getElementById('toggle-password').addEventListener('click', () => {
  const pwInput = document.getElementById('login-password');
  pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
});

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const errorBox = document.getElementById('login-error');
  const errorText = document.getElementById('login-error-text');

  const expected = DEMO_USERS[state.loginTab];
  if (username === expected.username && password === expected.password) {
    state.session = {
      username: expected.username,
      role: expected.role,
      label: expected.label
    };
    saveSession(state.session);
    errorBox.classList.add('hidden');
    document.getElementById('login-form').reset();
    renderAll();
    showToast(`Selamat datang, ${expected.label}!`);
  } else {
    errorText.textContent = `Username atau password ${expected.label} tidak sesuai. Gunakan akun demo di bawah.`;
    errorBox.classList.remove('hidden');
  }
});

document.getElementById('btn-logout').addEventListener('click', () => {
  state.session = null;
  saveSession(null);
  closeDetailModal();
  closeFormModal();
  closeDeleteModal();
  renderAll();
  showToast('Anda telah keluar dari portal');
});

// App Event Listeners
document.getElementById('btn-add-ekskul').addEventListener('click', () => openFormModal());

document.getElementById('btn-reset-data').addEventListener('click', () => {
  if (getCurrentRole() !== 'admin') return;
  state.ekskulList = JSON.parse(JSON.stringify(DEFAULT_EKSKUL));
  saveData();
  renderAll();
  showToast('Data ekstrakurikuler dikembalikan ke default');
});

document.getElementById('search-input').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderEkskulList();
});

document.getElementById('filter-kategori').addEventListener('change', (e) => {
  state.categoryFilter = e.target.value;
  renderEkskulList();
});

document.getElementById('day-filters').addEventListener('click', (e) => {
  const pill = e.target.closest('.day-pill');
  if (!pill) return;
  state.dayFilter = pill.dataset.day;
  renderFilterControls();
  renderEkskulList();
});

document.getElementById('btn-view-grid').addEventListener('click', () => {
  state.viewMode = 'grid';
  renderFilterControls();
  renderEkskulList();
});

document.getElementById('btn-view-table').addEventListener('click', () => {
  state.viewMode = 'table';
  renderFilterControls();
  renderEkskulList();
});

// Event delegation for card & table actions
document.getElementById('ekskul-container').addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  const id = target.dataset.id;

  if (action === 'detail') openDetailModal(id);
  if (action === 'edit') openFormModal(id);
  if (action === 'delete') openDeleteModal(id);
});

// Form submit
document.getElementById('ekskul-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (getCurrentRole() !== 'admin') return;

  const id = document.getElementById('field-id').value;
  const payload = {
    id: id || `eks-${Date.now()}`,
    nama: document.getElementById('field-nama').value.trim(),
    kategori: document.getElementById('field-kategori').value,
    status: document.getElementById('field-status').value,
    hari: document.getElementById('field-hari').value.trim(),
    waktu: document.getElementById('field-waktu').value.trim(),
    tempat: document.getElementById('field-tempat').value.trim(),
    pembina: document.getElementById('field-pembina').value.trim(),
    kuota: parseInt(document.getElementById('field-kuota').value, 10) || 20,
    deskripsi: document.getElementById('field-deskripsi').value.trim()
  };

  if (id) {
    const idx = state.ekskulList.findIndex(i => i.id === id);
    if (idx !== -1) state.ekskulList[idx] = payload;
    showToast(`Data "${payload.nama}" berhasil diperbarui`);
  } else {
    state.ekskulList.unshift(payload);
    showToast(`Ekskul "${payload.nama}" berhasil ditambahkan`);
  }

  saveData();
  closeFormModal();
  renderAll();
});

// Delete confirm
document.getElementById('btn-confirm-delete').addEventListener('click', () => {
  if (getCurrentRole() !== 'admin' || !state.pendingDeleteId) return;
  const targetItem = state.ekskulList.find(i => i.id === state.pendingDeleteId);
  state.ekskulList = state.ekskulList.filter(i => i.id !== state.pendingDeleteId);
  saveData();
  closeDeleteModal();
  renderAll();
  if (targetItem) showToast(`Ekskul "${targetItem.nama}" telah dihapus`);
});

// Modal close buttons
document.getElementById('close-detail-modal').addEventListener('click', closeDetailModal);
document.getElementById('btn-detail-ok').addEventListener('click', closeDetailModal);
document.getElementById('close-form-modal').addEventListener('click', closeFormModal);
document.getElementById('btn-cancel-form').addEventListener('click', closeFormModal);
document.getElementById('btn-cancel-delete').addEventListener('click', closeDeleteModal);

// Close modals on backdrop click
[
  ['detail-modal', closeDetailModal],
  ['form-modal', closeFormModal],
  ['delete-modal', closeDeleteModal]
].forEach(([modalId, closeFn]) => {
  document.getElementById(modalId).addEventListener('click', (e) => {
    if (e.target.id === modalId) closeFn();
  });
});

// Initial render
renderAll();
