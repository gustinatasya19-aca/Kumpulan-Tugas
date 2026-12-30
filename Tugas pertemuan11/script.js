
// ======================================
// MATERI 11 - DOM DAN EVENT
// Checklist Persiapan Workshop
// ======================================

// Memilih elemen menggunakan querySelector
const form = document.querySelector("#formChecklist");
const inputJudul = document.querySelector("#inputJudul");
const daftarChecklist = document.querySelector("#daftarChecklist");
const jumlahAktif = document.querySelector("#jumlahAktif");
const pesanKosong = document.querySelector("#pesanKosong");
const pesanError = document.querySelector("#pesanError");

// Fungsi memperbarui jumlah aktif dan pesan kosong
function perbaruiTampilan() {

    // Mengambil semua item yang belum selesai
    const itemAktif = daftarChecklist.querySelectorAll(
        ".item:not(.selesai)"
    );

    // Menghitung jumlah kegiatan aktif
    jumlahAktif.textContent = itemAktif.length;

    // Menampilkan pesan jika daftar kosong
    if (daftarChecklist.children.length === 0) {
        pesanKosong.style.display = "block";
    } else {
        pesanKosong.style.display = "none";
    }
}


// ======================================
// FUNGSI MENAMBAHKAN KEGIATAN
// ======================================

function tambahKegiatan(judul) {

    // Membuat elemen baru menggunakan createElement
    const item = document.createElement("li");
    item.classList.add("item");

    // Membuat teks judul menggunakan textContent
    const teks = document.createElement("span");
    teks.textContent = judul;

    // Membuat tombol status
    const tombolStatus = document.createElement("button");
    tombolStatus.classList.add("btn-status");
    tombolStatus.textContent = "Tandai Selesai";
    tombolStatus.setAttribute("aria-pressed", "false");

    // Event untuk mengubah status kegiatan
    tombolStatus.addEventListener("click", function() {

        const sudahSelesai = item.classList.toggle("selesai");

        if (sudahSelesai) {
            tombolStatus.textContent = "Aktifkan Kembali";
            tombolStatus.setAttribute("aria-pressed", "true");
        } else {
            tombolStatus.textContent = "Tandai Selesai";
            tombolStatus.setAttribute("aria-pressed", "false");
        }

        perbaruiTampilan();
    });


    // Membuat tombol hapus
    const tombolHapus = document.createElement("button");
    tombolHapus.classList.add("btn-hapus");
    tombolHapus.textContent = "Hapus";

    // Event untuk menghapus kegiatan
    tombolHapus.addEventListener("click", function() {

        item.remove();

        perbaruiTampilan();
    });


    // Memasukkan elemen ke dalam daftar
    item.appendChild(teks);
    item.appendChild(tombolStatus);
    item.appendChild(tombolHapus);

    daftarChecklist.appendChild(item);

    // Memperbarui jumlah aktif
    perbaruiTampilan();
}


// ======================================
// EVENT SUBMIT FORM
// ======================================

form.addEventListener("submit", function(event) {

    // Mencegah halaman melakukan reload
    event.preventDefault();

    // Mengambil input dan menghapus spasi
    const judul = inputJudul.value.trim();

    // Validasi judul kosong
    if (judul === "") {
        pesanError.textContent =
            "Judul kegiatan tidak boleh kosong!";

        inputJudul.focus();
        return;
    }

    // Menghilangkan pesan error
    pesanError.textContent = "";

    // Menambahkan kegiatan
    tambahKegiatan(judul);

    // Mengosongkan input
    inputJudul.value = "";

    inputJudul.focus();
});


// ======================================
// TAMPILAN AWAL
// ======================================

perbaruiTampilan();
