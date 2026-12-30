import "./style.css";
import React, {
    useState,
    useRef,
    useMemo,
    useCallback
} from "react";

import TaskItem from "./components/TaskItem";

function App() {

    const [tasks, setTasks] = useState([]);
    const [judul, setJudul] = useState("");
    const [search, setSearch] = useState("");

    const inputRef = useRef(null);

    // Tambah satu tugas
    const tambahTugas = (e) => {
        e.preventDefault();

        const nama = judul.trim();

        if (!nama) {
            inputRef.current?.focus();
            return;
        }

        const tugasBaru = {
            id: crypto.randomUUID(),
            judul: nama,
            selesai: false
        };

        setTasks(prev => [...prev, tugasBaru]);

        setJudul("");
        inputRef.current?.focus();
    };

    // Tambah tepat tiga contoh tugas
    const tambahTigaContoh = () => {

        const contoh = [
            {
                id: crypto.randomUUID(),
                judul: "Belajar HTML Dasar",
                selesai: false
            },
            {
                id: crypto.randomUUID(),
                judul: "Belajar CSS",
                selesai: false
            },
            {
                id: crypto.randomUUID(),
                judul: "Belajar React",
                selesai: false
            }
        ];

        setTasks(prev => [...prev, contoh[0]]);
        setTasks(prev => [...prev, contoh[1]]);
        setTasks(prev => [...prev, contoh[2]]);
    };

    // Mengubah status tugas
    const ubahStatus = useCallback((id) => {

        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, selesai: !task.selesai }
                    : task
            )
        );

    }, []);

    // Pencarian menggunakan useMemo
    const hasilPencarian = useMemo(() => {

        return tasks.filter(task =>
            task.judul
                .toLowerCase()
                .includes(search.trim().toLowerCase())
        );

    }, [tasks, search]);

    const jumlahSelesai = tasks.filter(
        task => task.selesai
    ).length;

    return (
        <div className="container">

            <header className="header">
                <h1>Panel Tugas Belajar</h1>
                <p>
                    Kelola dan pantau aktivitas belajar
                    Anda dengan mudah.
                </p>
            </header>

            <section className="form-section">

                <h2>Tambah Tugas Baru</h2>

                <form onSubmit={tambahTugas}>

                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Masukkan judul tugas..."
                        value={judul}
                        onChange={e => setJudul(e.target.value)}
                    />

                    <button type="submit" className="btn-tambah">
                        Tambah Tugas
                    </button>

                </form>

                <button
                    type="button"
                    className="btn-contoh"
                    onClick={tambahTigaContoh}
                >
                    + Tambah 3 Contoh
                </button>

            </section>

            <section className="search-section">

                <h2>Cari Tugas</h2>

                <input
                    type="text"
                    placeholder="Cari tugas..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

            </section>

            <section className="info">

                <div className="info-box">
                    <h3>{tasks.length}</h3>
                    <p>Total Tugas</p>
                </div>

                <div className="info-box">
                    <h3>{jumlahSelesai}</h3>
                    <p>Tugas Selesai</p>
                </div>

                <div className="info-box">
                    <h3>{tasks.length - jumlahSelesai}</h3>
                    <p>Belum Selesai</p>
                </div>

            </section>

            <section className="task-section">

                <h2>Daftar Tugas Belajar</h2>

                {tasks.length === 0 ? (

                    <div className="pesan">
                        Belum ada tugas. Silakan tambahkan tugas baru.
                    </div>

                ) : hasilPencarian.length === 0 ? (

                    <div className="pesan">
                        Tugas yang Anda cari tidak ditemukan.
                    </div>

                ) : (

                    <div className="daftar-tugas">

                        {hasilPencarian.map(task => (

                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={ubahStatus}
                            />

                        ))}

                    </div>

                )}

            </section>

            <footer className="footer">
                <p>
                    &copy; 2026 Panel Pengelola Tugas Belajar
                </p>
            </footer>

        </div>
    );
}

export default App;
