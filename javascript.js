const modalTambah = document.getElementById("modalTambah");
const modalEdit = document.getElementById("modalEdit");
const btnBukaTambah = document.getElementById("btnBukaTambah");
const daftarProduk = document.getElementById("daftarProduk");
const jumlahProduk = document.getElementById("jumlahProduk");
const inputCari = document.getElementById("inputCari");

let kartuDipilih = null;

function updateJumlah() {
  const total = daftarProduk.querySelectorAll(".card").length;
  jumlahProduk.textContent = total + " products";
}

btnBukaTambah.onclick = function () {
  modalTambah.style.display = "flex";
};

function tutupModal() {
  modalTambah.style.display = "none";
  modalEdit.style.display = "none";
}

document.getElementById("formTambah").onsubmit = function (e) {
  e.preventDefault();

  const nama = document.getElementById("tambahNama").value;
  const hargaAngka = document.getElementById("tambahHarga").value;
  const kategori = document.getElementById("tambahKategori").value;
  const desk = document.getElementById("tambahDesk").value;

  const hargaFormat = hargaAngka.startsWith("$") ? hargaAngka : "$" + hargaAngka;

  const kartuBaru = document.createElement("div");
  kartuBaru.className = "card";
  kartuBaru.innerHTML = `
    <span class="badge">${kategori}</span>
    <div class="img-box">No Image</div>
    <h3 class="judul-produk">${nama}</h3>
    <p class="harga-produk">${hargaFormat}</p>
    <p class="desk-produk">${desk}</p>
    <div class="card-footer">
      <button class="btn-edit" onclick="bukaEdit(this)">✏️ Edit</button>
      <button class="btn-hapus" onclick="hapusProduk(this)">🗑️</button>
    </div>
  `;

  daftarProduk.appendChild(kartuBaru);
  document.getElementById("formTambah").reset();
  tutupModal();
  updateJumlah();
};

function bukaEdit(tombol) {
  kartuDipilih = tombol.closest(".card");

  const kategoriLama = kartuDipilih.querySelector(".badge").textContent;
  const namaLama = kartuDipilih.querySelector(".judul-produk").textContent;
  const hargaLama = kartuDipilih.querySelector(".harga-produk").textContent.replace("$", "");
  const deskLama = kartuDipilih.querySelector(".desk-produk").textContent;

  document.getElementById("editKategori").value = kategoriLama;
  document.getElementById("editNama").value = namaLama;
  document.getElementById("editHarga").value = hargaLama;
  document.getElementById("editDesk").value = deskLama;

  modalEdit.style.display = "flex";
}

document.getElementById("formEdit").onsubmit = function (e) {
  e.preventDefault();

  const namaBaru = document.getElementById("editNama").value;
  const hargaBaru = document.getElementById("editHarga").value;
  const kategoriBaru = document.getElementById("editKategori").value;
  const deskBaru = document.getElementById("editDesk").value;

  kartuDipilih.querySelector(".badge").textContent = kategoriBaru;
  kartuDipilih.querySelector(".judul-produk").textContent = namaBaru;
  kartuDipilih.querySelector(".harga-produk").textContent = hargaBaru.startsWith("$") ? hargaBaru : "$" + hargaBaru;
  kartuDipilih.querySelector(".desk-produk").textContent = deskBaru;

  tutupModal();
};

function hapusProduk(tombol) {
  const kartu = tombol.closest(".card");
  kartu.remove();
  updateJumlah();
}

inputCari.oninput = function () {
  const kataKunci = inputCari.value.toLowerCase();
  const semuaKartu = daftarProduk.querySelectorAll(".card");

  semuaKartu.forEach(function (kartu) {
    const nama = kartu.querySelector(".judul-produk").textContent.toLowerCase();
    if (nama.includes(kataKunci)) {
      kartu.style.display = "flex";
    } else {
      kartu.style.display = "none";
    }
  });
};

updateJumlah();