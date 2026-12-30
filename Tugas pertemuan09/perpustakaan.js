// 1. CLASS DASAR (BUKU)
class Buku {
    // Private field untuk status peminjaman
    #statusDipinjam;

    // Constructor
    constructor(kode, judul) {
        this.kode = kode;
        this.judul = judul;
        this.#statusDipinjam = false;
    }

    // Private method untuk mengubah status
    #ubahStatus(status) {
        this.#statusDipinjam = status;
    }

    // Method untuk meminjam buku
    pinjam() {
        if (this.#statusDipinjam) {
            return `GAGAL: Buku "${this.judul}" sedang dipinjam.`;
        }

        this.#ubahStatus(true);
        return `BERHASIL: Buku "${this.judul}" berhasil dipinjam.`;
    }

    // Method untuk mengembalikan buku
    kembalikan() {
        if (!this.#statusDipinjam) {
            return `GAGAL: Buku "${this.judul}" belum dipinjam.`;
        }

        this.#ubahStatus(false);
        return `BERHASIL: Buku "${this.judul}" berhasil dikembalikan.`;
    }

    // Method durasi peminjaman
    getDurasiPinjam() {
        return 7;
    }

    // Static method untuk validasi kode buku
    static validasiKode(kode) {
        return /^BK-\d{3}$/.test(kode);
    }
}


// 2. CLASS TURUNAN BUKU FISIK
class BukuFisik extends Buku {
    constructor(kode, judul) {
        super(kode, judul);
    }

    // Override durasi peminjaman
    getDurasiPinjam() {
        return 7;
    }
}


// 3. CLASS TURUNAN BUKU DIGITAL
class BukuDigital extends Buku {
    constructor(kode, judul) {
        super(kode, judul);
    }

    // Override durasi peminjaman
    getDurasiPinjam() {
        return 3;
    }
}


// ==========================================
// 4. PROGRAM UTAMA / PENGUJIAN
// ==========================================

console.log("======================================");
console.log("       SISTEM PEMINJAMAN BUKU");
console.log("======================================");

// Membuat instance buku
const buku1 = new BukuFisik("BK-001", "Pemrograman JavaScript");
const buku2 = new BukuDigital("BK-002", "Belajar OOP");

// ------------------------------------------
// A. VALIDASI KODE BUKU
// ------------------------------------------
console.log("\n--- A. VALIDASI KODE BUKU ---");

console.log(
    "Kode BK-001:",
    Buku.validasiKode("BK-001") ? "VALID" : "TIDAK VALID"
);

console.log(
    "Kode ABC:",
    Buku.validasiKode("ABC") ? "VALID" : "TIDAK VALID"
);

// ------------------------------------------
// B. MENAMPILKAN DURASI PEMINJAMAN
// ------------------------------------------
console.log("\n--- B. DURASI PEMINJAMAN ---");

console.log(
    `${buku1.judul}: ${buku1.getDurasiPinjam()} hari (Buku Fisik)`
);

console.log(
    `${buku2.judul}: ${buku2.getDurasiPinjam()} hari (Buku Digital)`
);

// ------------------------------------------
// C. MENGEMBALIKAN BUKU YANG BELUM DIPINJAM
// ------------------------------------------
console.log("\n--- C. PENGEMBALIAN BUKU ---");

console.log(buku1.kembalikan());

// ------------------------------------------
// D. PEMINJAMAN PERTAMA
// ------------------------------------------
console.log("\n--- D. PEMINJAMAN PERTAMA ---");

console.log(buku1.pinjam());

// ------------------------------------------
// E. PEMINJAMAN KEDUA (DITOLAK)
// ------------------------------------------
console.log("\n--- E. PEMINJAMAN KEDUA ---");

console.log(buku1.pinjam());

// ------------------------------------------
// F. PENGEMBALIAN BUKU
// ------------------------------------------
console.log("\n--- F. PENGEMBALIAN BUKU ---");

console.log(buku1.kembalikan());

// ------------------------------------------
// G. MEMINJAM KEMBALI SETELAH DIKEMBALIKAN
// ------------------------------------------
console.log("\n--- G. PEMINJAMAN KEMBALI ---");

console.log(buku1.pinjam());

// ------------------------------------------
// H. PENGUJIAN BUKU DIGITAL
// ------------------------------------------
console.log("\n--- H. PEMINJAMAN BUKU DIGITAL ---");

console.log(buku2.pinjam());
console.log(buku2.kembalikan());

// ------------------------------------------
// I. PENGUJIAN PROTOTYPE
// ------------------------------------------
console.log("\n--- I. PENGUJIAN PROTOTYPE ---");

const buku3 = new BukuFisik("BK-003", "Dasar Pemrograman");

console.log(
    "Apakah dua instance BukuFisik berbagi method pinjam?",
    buku1.pinjam === buku3.pinjam
);

console.log(
    "Apakah dua instance BukuFisik berbagi prototype?",
    Object.getPrototypeOf(buku1) === Object.getPrototypeOf(buku3)
);

// ==========================================
// PROGRAM SELESAI
// ==========================================

console.log("\n======================================");
console.log("       PENGUJIAN PROGRAM SELESAI");
console.log("======================================");
