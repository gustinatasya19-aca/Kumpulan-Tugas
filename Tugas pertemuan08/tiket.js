
// ============================================
// MATERI 08
// FUNCTION, SCOPE, HOISTING, CLOSURE, DAN THIS
// PROYEK PENGHITUNG TIKET WORKSHOP
// ============================================


// 1. FUNCTION DECLARATION
// Membuat sesi workshop dengan kuota lokal (closure)

function buatSesi(nama, kuotaAwal) {

    // Scope lokal: kuota hanya bisa diakses dari dalam fungsi
    let kuota = kuotaAwal;

    // Object sesi
    return {

        nama: nama,

        // Method biasa menggunakan this
        tampilkanNama: function () {
            return this.nama;
        },

        // Method untuk memesan tiket
        pesan: function (jumlah) {

            // Validasi jumlah tiket
            if (!validasiJumlah(jumlah)) {

                console.log(
                    `Pemesanan ${this.nama} ditolak: jumlah harus bilangan bulat positif.`
                );

                return false;
            }

            // Memeriksa sisa kuota
            if (jumlah > kuota) {

                console.log(
                    `Pemesanan ${this.nama} ditolak: kuota tidak mencukupi.`
                );

                return false;
            }

            // Mengurangi kuota
            kuota -= jumlah;

            console.log(
                `Berhasil memesan ${jumlah} tiket ${this.nama}.`
            );

            return true;
        },

        // Method closure untuk melihat sisa kuota
        lihatSisa: function () {
            return kuota;
        }

    };
}


// 2. FUNCTION EXPRESSION
// Memvalidasi jumlah tiket

const validasiJumlah = function (jumlah) {

    return (
        Number.isInteger(jumlah) &&
        jumlah > 0
    );

};


// 3. ARROW FUNCTION
// Membuat format ringkasan tiket

const formatRingkasan = (nama, sisa) => {

    return `${nama}: sisa kuota ${sisa} tiket`;

};


// 4. MEMBUAT DUA SESI WORKSHOP
// Setiap sesi memiliki kuota sendiri

const sesiA = buatSesi("Sesi A", 5);

const sesiB = buatSesi("Sesi B", 3);


// 5. MENAMPILKAN INFORMASI AWAL

console.log("\n==================================");
console.log("      PENGHITUNG TIKET WORKSHOP");
console.log("==================================");

console.log("\n--- KUOTA AWAL ---");

console.log(sesiA.tampilkanNama());
console.log("Kuota:", sesiA.lihatSisa());

console.log(sesiB.tampilkanNama());
console.log("Kuota:", sesiB.lihatSisa());


// 6. PENGUJIAN PEMESANAN TIKET

console.log("\n--- PENGUJIAN 1 ---");
console.log("Pesan 2 tiket Sesi A");

sesiA.pesan(2);


// 7. MENAMPILKAN SISA KUOTA

console.log("\n--- SISA KUOTA ---");

console.log(
    formatRingkasan(
        sesiA.tampilkanNama(),
        sesiA.lihatSisa()
    )
);

console.log(
    formatRingkasan(
        sesiB.tampilkanNama(),
        sesiB.lihatSisa()
    )
);


// 8. PENGUJIAN KUOTA MELEBIHI SISA

console.log("\n--- PENGUJIAN 2 ---");
console.log("Pesan 4 tiket Sesi A");

sesiA.pesan(4);


// 9. PENGUJIAN INPUT TIDAK VALID

console.log("\n--- PENGUJIAN 3 ---");

console.log("Pesan 0 tiket Sesi A");
sesiA.pesan(0);

console.log("Pesan 1.5 tiket Sesi A");
sesiA.pesan(1.5);


// 10. MEMASTIKAN KUOTA TIDAK BERUBAH

console.log("\n--- SISA KUOTA SETELAH DITOLAK ---");

console.log(
    formatRingkasan(
        sesiA.tampilkanNama(),
        sesiA.lihatSisa()
    )
);

console.log(
    formatRingkasan(
        sesiB.tampilkanNama(),
        sesiB.lihatSisa()
    )
);


// 11. DEMO HOISTING
// Function declaration dapat dipanggil sebelum deklarasi.

console.log("\n==================================");
console.log("         DEMO HOISTING");
console.log("==================================");

function demoHoisting() {

    console.log("\n--- FUNCTION DECLARATION ---");

    // Dipanggil sebelum deklarasi
    tampilkanPesan();

    function tampilkanPesan() {
        console.log(
            "Berhasil! Function declaration dapat dipanggil sebelum deklarasi."
        );
    }


    console.log("\n--- FUNCTION EXPRESSION ---");

    // Function expression dipanggil sebelum deklarasi.
    // Error ditangani menggunakan try-catch.

    try {

        jalankanEkspresi();

        const jalankanEkspresi = function () {
            console.log("Function expression berhasil.");
        };

    } catch (error) {

        console.log(
            "Error berhasil ditangani: " + error.name
        );

        console.log(
            "Function expression dengan const tidak dapat dipanggil sebelum deklarasi."
        );

    }

}


// Menjalankan demo hoisting
demoHoisting();


// 12. RINGKASAN AKHIR

console.log("\n==================================");
console.log("       RINGKASAN AKHIR");
console.log("==================================");

console.log(
    formatRingkasan("Sesi A", sesiA.lihatSisa())
);

console.log(
    formatRingkasan("Sesi B", sesiB.lihatSisa())
);

console.log("\nProgram penghitung tiket selesai.");

console.log("==================================");
