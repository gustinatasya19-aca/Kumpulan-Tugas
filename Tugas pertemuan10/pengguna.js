
/*
 * MATERI 10 - JAVASCRIPT ASYNCHRONOUS
 * Proyek: Pencarian Pengguna
 * Node.js versi 18+
 */

// ======================================
// 1. DEMO CALLBACK DENGAN setTimeout
// ======================================

function demoCallback() {
    console.log("\n===== DEMO CALLBACK =====");

    console.log("1. Program dimulai");

    setTimeout(() => {
        console.log("2. Callback dijalankan setelah 1 detik");
    }, 1000);

    console.log("3. Program dilanjutkan tanpa menunggu callback");
}


// ======================================
// 2. DEMO PROMISE (RESOLVE DAN REJECT)
// ======================================

function demoPromise(label, gagal = false) {
    console.log(`\n===== DEMO PROMISE: ${label} =====`);

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (gagal) {
                reject(new Error("Promise mengalami kegagalan"));
            } else {
                resolve("Promise berhasil dijalankan");
            }
        }, 500);
    })
    .then((hasil) => {
        console.log("THEN:", hasil);
    })
    .catch((error) => {
        console.log("CATCH:", error.message);
    })
    .finally(() => {
        console.log("FINALLY: Proses Promise selesai");
    });
}


// ======================================
// 3. FUNGSI PENCARIAN PENGGUNA
// ======================================

async function cariPengguna(id) {

    console.log("\n===== PENCARIAN PENGGUNA =====");
    console.log("ID yang dicari:", id);

    try {

        // Validasi ID sebelum mengirim request
        if (!/^[1-9]\d*$/.test(id)) {
            console.log("ERROR: ID harus berupa integer positif!");
            return;
        }

        const userId = Number(id);

        console.log("Mengirim request ke server...");

        // Simulasi kegagalan jaringan
        const mode = process.env.PENGGUNA_MODE || "normal";

        if (mode === "mock-reject" || mode === "offline") {
            throw new Error("Simulasi gangguan jaringan / koneksi offline");
        }

        // Mengambil data menggunakan FETCH
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        // Memeriksa status response
        if (!response.ok) {

            if (response.status === 404) {
                console.log("ERROR 404: Pengguna tidak ditemukan!");
                return;
            }

            throw new Error(
                `Gangguan request. Status: ${response.status}`
            );
        }

        // Mengubah response menjadi JSON
        const pengguna = await response.json();

        // Menampilkan data pengguna
        console.log("\nPENGGUNA DITEMUKAN!");
        console.log("ID    :", pengguna.id);
        console.log("Nama  :", pengguna.name);
        console.log("Email :", pengguna.email);

    } catch (error) {

        console.log("\nERROR:", error.message);

        if (error.name === "TypeError") {
            console.log("Terjadi gangguan jaringan atau koneksi internet.");
        }

    } finally {

        console.log("\nFINALLY: Proses pencarian pengguna selesai.");
    }
}


// ======================================
// 4. PROGRAM UTAMA
// ======================================

async function main() {

    console.log("================================");
    console.log(" PROGRAM PENCARIAN PENGGUNA");
    console.log("================================");

    // Membaca ID dari command line
    const id = process.argv[2];

    if (id === undefined) {
        console.log("Gunakan perintah: node pengguna.js <ID>");
        return;
    }

    // Menjalankan demo callback
    demoCallback();

    // Menjalankan demo Promise resolve dan reject
    await demoPromise("RESOLVE");
    await demoPromise("REJECT", true);

    // Menjalankan pencarian pengguna
    await cariPengguna(id);

    console.log("\n===== PROGRAM SELESAI =====");
}


// Menjalankan program utama
main();
