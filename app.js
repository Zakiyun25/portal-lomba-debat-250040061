const KEY_TIM = "data_tim_debat_250040061";
const KEY_SESI = "sesi_peserta_debat_250040061";

const AKUN_DEMO = {
  email: "peserta@kampus.ac.id",
  pass: "debat2026",
  tim: "Tim Garuda"
};

const dataAwalTim = [
  {
    id: 1,
    namaTim: "Tim Garuda",
    email: "peserta@kampus.ac.id",
    hp: "081234567890",
    peran: {
      p1: "Raka (Pembicara 1 - Pembuka)",
      p2: "Nadia (Pembicara 2 - Pengembang)",
      p3: "Dimas (Pembicara 3 - Penutup)"
    }
  },
  {
    id: 2,
    namaTim: "Tim Nalar",
    email: "nalar@email.com",
    hp: "085211223344",
    peran: {
      p1: "Bima (Pembicara 1 - Pembuka)",
      p2: "Siti (Pembicara 2 - Pengembang)",
      p3: "Fajar (Pembicara 3 - Penutup)"
    }
  }
];

const formDaftar = document.getElementById("formDaftar");
const tabelTim = document.getElementById("tabelTim");
const pesanForm = document.getElementById("pesanForm");

const formLogin = document.getElementById("formLogin");
const btnLogin = document.getElementById("btnLogin");
const errLogin = document.getElementById("errLogin");
const panelPeserta = document.getElementById("panelPeserta");

// Ambil & simpan data tim di localStorage
function ambilDataTim() {
  try {
    const tersimpan = localStorage.getItem(KEY_TIM);
    if (!tersimpan) {
      localStorage.setItem(KEY_TIM, JSON.stringify(dataAwalTim));
      return [...dataAwalTim];
    }
    const hasil = JSON.parse(tersimpan);
    return Array.isArray(hasil) ? hasil : [...dataAwalTim];
  } catch (e) {
    console.log("Error baca localStorage:", e);
    return [...dataAwalTim];
  }
}

function simpanDataTim(daftar) {
  localStorage.setItem(KEY_TIM, JSON.stringify(daftar));
}

// Sesi login di sessionStorage
function ambilSesi() {
  try {
    const sesi = sessionStorage.getItem(KEY_SESI);
    return sesi ? JSON.parse(sesi) : null;
  } catch (e) {
    return null;
  }
}

function simpanSesi(data) {
  sessionStorage.setItem(KEY_SESI, JSON.stringify(data));
}

function hapusSesi() {
  sessionStorage.removeItem(KEY_SESI);
}

// Hindari karakter aneh saat render ke HTML
function bersihkanTeks(teks) {
  const div = document.createElement("div");
  div.textContent = String(teks);
  return div.innerHTML;
}

// Tampilkan data ke tabel
function renderTabelTim(daftar) {
  tabelTim.innerHTML = "";

  if (daftar.length === 0) {
    tabelTim.innerHTML = `<tr><td colspan="4">Belum ada tim yang mendaftar.</td></tr>`;
    return;
  }

  daftar.forEach((item, idx) => {
    const baris = document.createElement("tr");
    baris.innerHTML = `
      <td>${idx + 1}</td>
      <td><b>${bersihkanTeks(item.namaTim)}</b></td>
      <td>
        <div>P1: ${bersihkanTeks(item.peran.p1)}</div>
        <div>P2: ${bersihkanTeks(item.peran.p2)}</div>
        <div>P3: ${bersihkanTeks(item.peran.p3)}</div>
      </td>
      <td>
        <div>${bersihkanTeks(item.email)}</div>
        <div class="kecil">${bersihkanTeks(item.hp)}</div>
      </td>
    `;
    tabelTim.appendChild(baris);
  });
}

// Reset pesan error form
function hapusPesanError() {
  document.getElementById("errTim").textContent = "";
  document.getElementById("errEmail").textContent = "";
  document.getElementById("errHp").textContent = "";
  document.getElementById("errAnggota").textContent = "";
  document.getElementById("errSetuju").textContent = "";
  pesanForm.textContent = "";
  pesanForm.style.color = "";
}

// Validasi input form pendaftaran
function cekFormDaftar(data) {
  hapusPesanError();
  let valid = true;

  if (data.namaTim.trim().length < 2) {
    document.getElementById("errTim").textContent = "Nama tim wajib diisi.";
    valid = false;
  }

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(data.email.trim())) {
    document.getElementById("errEmail").textContent = "Format email belum benar.";
    valid = false;
  }

  const angkaHp = data.hp.replace(/\D/g, "");
  if (angkaHp.length < 8) {
    document.getElementById("errHp").textContent = "No HP wajib diisi minimal 8 digit.";
    valid = false;
  }

  if (
    data.p1.trim() === "" ||
    data.p2.trim() === "" ||
    data.p3.trim() === ""
  ) {
    document.getElementById("errAnggota").textContent = "Isi nama untuk ketiga peran pembicara (1, 2, dan 3).";
    valid = false;
  }

  if (!data.setuju) {
    document.getElementById("errSetuju").textContent = "Centang persetujuan aturan lomba dulu.";
    valid = false;
  }

  return valid;
}

formDaftar.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputData = {
    namaTim: document.getElementById("namaTim").value,
    email: document.getElementById("emailTim").value,
    hp: document.getElementById("hpTim").value,
    p1: document.getElementById("anggota1").value,
    p2: document.getElementById("anggota2").value,
    p3: document.getElementById("anggota3").value,
    setuju: document.getElementById("setuju").checked
  };

  if (!cekFormDaftar(inputData)) {
    pesanForm.textContent = "Masih ada isian yang belum pas, cek pesan merah di atas.";
    pesanForm.style.color = "#b91c1c";
    return;
  }

  const daftarLama = ambilDataTim();
  const timBaru = {
    id: Date.now(),
    namaTim: inputData.namaTim.trim(),
    email: inputData.email.trim(),
    hp: inputData.hp.trim(),
    peran: {
      p1: inputData.p1.trim(),
      p2: inputData.p2.trim(),
      p3: inputData.p3.trim()
    }
  };

  daftarLama.push(timBaru);
  simpanDataTim(daftarLama);
  renderTabelTim(daftarLama);
  renderPanelPeserta();

  formDaftar.reset();
  pesanForm.textContent = `Pendaftaran "${timBaru.namaTim}" berhasil disimpan.`;
  pesanForm.style.color = "#15803d";
});

const btnResetTim = document.getElementById("btnResetTim");
if (btnResetTim) {
  btnResetTim.addEventListener("click", () => {
    localStorage.setItem(KEY_TIM, JSON.stringify(dataAwalTim));
    const dataBaru = ambilDataTim();
    renderTabelTim(dataBaru);
    renderPanelPeserta();
    pesanForm.textContent = "Data tim dikembalikan ke data awal.";
    pesanForm.style.color = "#1f2937";
  });
}

// Simulasi proses login asinkron dengan async/await
function prosesLoginDummy(email, pass) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cocokEmail = email.trim().toLowerCase() === AKUN_DEMO.email;
      const cocokPass = pass === AKUN_DEMO.pass;

      if (cocokEmail && cocokPass) {
        const tokenDummy = "DUMMY-" + btoa(`${AKUN_DEMO.email}:${Date.now()}`);
        resolve({
          email: AKUN_DEMO.email,
          tim: AKUN_DEMO.tim,
          token: tokenDummy,
          waktuLogin: new Date().toLocaleString("id-ID")
        });
      } else {
        reject(new Error("Email atau password demo salah."));
      }
    }, 800);
  });
}

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault();
  errLogin.textContent = "";

  const email = document.getElementById("userEmail").value;
  const pass = document.getElementById("userPass").value;

  if (!email.trim() || !pass.trim()) {
    errLogin.textContent = "Email dan password tidak boleh kosong.";
    return;
  }

  btnLogin.disabled = true;
  btnLogin.textContent = "Proses login...";

  try {
    const dataSesi = await prosesLoginDummy(email, pass);
    simpanSesi(dataSesi);
    renderPanelPeserta();
  } catch (err) {
    errLogin.textContent = err.message;
  } finally {
    btnLogin.disabled = false;
    btnLogin.textContent = "Login";
  }
});

// Tampilkan halaman peserta / status sesi
function renderPanelPeserta() {
  const sesi = ambilSesi();

  if (!sesi || !sesi.token) {
    panelPeserta.innerHTML = `
      <h3>Halaman Peserta</h3>
      <p class="kecil">Kamu belum login atau sesi sudah habis. Login dulu pakai akun demo di samping untuk melihat data tim.</p>
    `;
    return;
  }

  const daftarTim = ambilDataTim();
  const timPeserta =
    daftarTim.find((t) => t.email.toLowerCase() === sesi.email.toLowerCase()) || daftarTim[0];

  panelPeserta.innerHTML = `
    <h3>Halaman Peserta (Sesi Aktif)</h3>
    <p><b>Tim:</b> ${bersihkanTeks(sesi.tim)}</p>
    <p class="kecil">Email: ${bersihkanTeks(sesi.email)} | Login: ${bersihkanTeks(sesi.waktuLogin)}</p>
    <p class="kecil"><b>Token dummy:</b> ${bersihkanTeks(sesi.token)}</p>
    ${
      timPeserta
        ? `
      <div class="jarak-kecil">
        <p><b>Data Pendaftaran Tim:</b></p>
        <p class="kecil">Nama Tim: ${bersihkanTeks(timPeserta.namaTim)}</p>
        <p class="kecil">Pembicara 1: ${bersihkanTeks(timPeserta.peran.p1)}</p>
        <p class="kecil">Pembicara 2: ${bersihkanTeks(timPeserta.peran.p2)}</p>
        <p class="kecil">Pembicara 3: ${bersihkanTeks(timPeserta.peran.p3)}</p>
      </div>
    `
        : `<p class="kecil">Belum ada data tim.</p>`
    }
    <button type="button" id="btnLogout" class="btn jarak-atas">Logout</button>
  `;

  document.getElementById("btnLogout").addEventListener("click", () => {
    hapusSesi();
    renderPanelPeserta();
  });
}

// Jalankan saat halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
  const daftar = ambilDataTim();
  renderTabelTim(daftar);
  renderPanelPeserta();
});