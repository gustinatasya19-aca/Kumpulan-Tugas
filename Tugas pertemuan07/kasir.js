
// ==========================================
// MATERI 07 - JAVASCRIPT DASAR
// PROYEK PROGRAM KASIR KANTIN
// ==========================================


// 1. KATALOG PRODUK
const katalog = [
    {
        id: 1,
        nama: "Roti",
        harga: 20000,
        stok: 10
    },
    {
        id: 2,
        nama: "Susu",
        harga: 15000,
        stok: 10
    },
    {
        id: 3,
        nama: "Nasi Goreng",
        harga: 18000,
        stok: 8
    },
    {
        id: 4,
        nama: "Air Mineral",
        harga: 5000,
        stok: 20
    },
    {
        id: 5,
        nama: "Mie Goreng",
        harga: 12000,
        stok: 10
    }
];


// 2. MENAMPILKAN KATALOG
function tampilkanKatalog() {
    console.log("\n==================================");
    console.log("       KATALOG PRODUK KANTIN");
    console.log("==================================");

    katalog.forEach((produk) => {
        console.log(
            `${produk.id}. ${produk.nama} - Rp${produk.harga.toLocaleString("id-ID")} (Stok: ${produk.stok})`
        );
    });
}


// 3. VALIDASI KUANTITAS
function validasiKuantitas(input, stok) {

    // Menolak input kosong
    if (input === null || String(input).trim() === "") {
        return {
            valid: false,
            pesan: "Input tidak boleh kosong."
        };
    }

    // Input harus berupa angka bulat positif
    const teks = String(input).trim();

    if (!/^[1-9]\d*$/.test(teks)) {
        return {
            valid: false,
            pesan: "Kuantitas harus angka bulat positif."
        };
    }

    const jumlah = Number(teks);

    // Memeriksa stok
    if (jumlah > stok) {
        return {
            valid: false,
            pesan: "Jumlah melebihi stok yang tersedia."
        };
    }

    return {
        valid: true,
        jumlah: jumlah
    };
}


// 4. MENAMPILKAN PRODUK YANG TERSEDIA
function tampilkanProdukTersedia() {

    const tersedia = katalog.filter(
        (produk) => produk.stok > 0
    );

    console.log("\nProduk yang tersedia:");

    tersedia.forEach((produk) => {
        console.log(`- ${produk.nama}`);
    });

    return tersedia;
}


// 5. MEMBUAT KERANJANG BELANJA
function buatKeranjang() {

    let keranjang = [];

    // Contoh kuantitas berbentuk string
    const transaksi = [
        {
            id: 1,
            kuantitas: "2"
        },
        {
            id: 2,
            kuantitas: "1"
        }
    ];

    transaksi.forEach((item) => {

        const produk = katalog.find(
            (p) => p.id === item.id
        );

        const hasil = validasiKuantitas(
            item.kuantitas,
            produk.stok
        );

        if (hasil.valid) {

            // push untuk menambahkan produk
            keranjang.push({
                id: produk.id,
                nama: produk.nama,
                harga: produk.harga,
                kuantitas: hasil.jumlah
            });

        } else {

            console.log("Input ditolak:", hasil.pesan);

        }

    });

    return keranjang;
}


// 6. MENGHITUNG SUBTOTAL DENGAN MAP DAN REDUCE
function hitungSubtotal(keranjang) {

    // map untuk menghitung subtotal setiap produk
    const detail = keranjang.map((item) => {

        return {
            ...item,
            subtotal: item.harga * item.kuantitas
        };

    });

    // reduce untuk menjumlahkan seluruh subtotal
    const subtotal = detail.reduce(
        (total, item) => total + item.subtotal,
        0
    );

    return {
        detail,
        subtotal
    };
}


// 7. MENGHITUNG DISKON ANGGOTA
function hitungDiskon(subtotal, anggota) {

    // Diskon 10% jika anggota dan subtotal minimal Rp50.000
    if (anggota && subtotal >= 50000) {
        return subtotal * 0.10;
    }

    return 0;
}


// 8. MENCETAK STRUK
function cetakStruk(keranjang, anggota) {

    const hasil = hitungSubtotal(keranjang);

    const subtotal = hasil.subtotal;

    const diskon = hitungDiskon(
        subtotal,
        anggota
    );

    const totalAkhir = subtotal - diskon;

    console.log("\n==================================");
    console.log("          STRUK KASIR KANTIN");
    console.log("==================================");

    console.log("Status Anggota :", anggota ? "Ya" : "Tidak");

    console.log("----------------------------------");

    console.log("Nama Produk | Qty | Harga | Subtotal");

    hasil.detail.forEach((item) => {

        console.log(
            `${item.nama} | ${item.kuantitas} | Rp${item.harga.toLocaleString("id-ID")} | Rp${item.subtotal.toLocaleString("id-ID")}`
        );

    });

    console.log("----------------------------------");

    console.log(
        "Subtotal    : Rp" + subtotal.toLocaleString("id-ID")
    );

    console.log(
        "Diskon      : Rp" + diskon.toLocaleString("id-ID")
    );

    console.log(
        "Total Akhir : Rp" + totalAkhir.toLocaleString("id-ID")
    );

    console.log("==================================");

    return {
        subtotal,
        diskon,
        totalAkhir
    };
}


// 9. PENGUJIAN VALIDASI
function ujiValidasi() {

    console.log("\n==================================");
    console.log("       PENGUJIAN VALIDASI");
    console.log("==================================");

    const contohInput = [
        "",
        "abc",
        "0",
        "-1",
        "1.5",
        "2"
    ];

    contohInput.forEach((input) => {

        const hasil = validasiKuantitas(input, 10);

        if (hasil.valid) {
            console.log(`Input "${input}" diterima: ${hasil.jumlah}`);
        } else {
            console.log(`Input "${input}" ditolak: ${hasil.pesan}`);
        }

    });
}


// 10. PROGRAM UTAMA
function jalankanKasir() {

    console.log("\n==================================");
    console.log("       PROGRAM KASIR KANTIN");
    console.log("==================================");

    // Menampilkan katalog
    tampilkanKatalog();

    // Menampilkan produk tersedia
    tampilkanProdukTersedia();

    // Membuat keranjang belanja
    let keranjang = buatKeranjang();

    // Pengujian 1: Anggota
    console.log("\n>>> PENGUJIAN 1: ANGGOTA");

    const hasilAnggota = cetakStruk(
        keranjang,
        true
    );

    // Pengujian 2: Nonanggota
    console.log("\n>>> PENGUJIAN 2: NONANGGOTA");

    const hasilNonanggota = cetakStruk(
        keranjang,
        false
    );

    // Pengujian 3: Menghapus produk susu
    console.log("\n>>> PENGUJIAN 3: HAPUS SUSU");

    const indeksSusu = keranjang.findIndex(
        (item) => item.nama === "Susu"
    );

    if (indeksSusu !== -1) {

        // splice untuk menghapus produk susu
        keranjang.splice(indeksSusu, 1);

        console.log("Produk Susu berhasil dihapus.");

    }

    const hasilHapus = cetakStruk(
        keranjang,
        false
    );

    // Pengujian validasi
    ujiValidasi();

    console.log("\n==================================");
    console.log("       RINGKASAN PENGUJIAN");
    console.log("==================================");

    console.log(
        "Anggota       : Rp" +
        hasilAnggota.totalAkhir.toLocaleString("id-ID")
    );

    console.log(
        "Nonanggota    : Rp" +
        hasilNonanggota.totalAkhir.toLocaleString("id-ID")
    );

    console.log(
        "Setelah hapus : Rp" +
        hasilHapus.totalAkhir.toLocaleString("id-ID")
    );

    console.log("==================================");
    console.log("       PROGRAM SELESAI");
    console.log("==================================");
}


// MENJALANKAN PROGRAM
jalankanKasir();
