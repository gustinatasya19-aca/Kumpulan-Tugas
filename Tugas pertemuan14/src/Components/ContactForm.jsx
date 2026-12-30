
import React, { useEffect, useState } from "react";

function ContactForm({ onAdd, onEdit, editingContact, onCancel }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [category, setCategory] = useState("Teman");
    const [error, setError] = useState("");

    useEffect(() => {
        if (editingContact) {
            setName(editingContact.name);
            setEmail(editingContact.email);
            setCategory(editingContact.category);
        } else {
            setName("");
            setEmail("");
            setCategory("Teman");
        }

        setError("");
    }, [editingContact]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim()) {
            setError("Nama wajib diisi.");
            return;
        }

        if (!email.trim()) {
            setError("Email wajib diisi.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Format email tidak valid.");
            return;
        }

        const contact = {
            id: editingContact
                ? editingContact.id
                : crypto.randomUUID(),
            name: name.trim(),
            email: email.trim(),
            category
        };

        if (editingContact) {
            onEdit(contact);
        } else {
            onAdd(contact);
        }

        setName("");
        setEmail("");
        setCategory("Teman");
        setError("");
    };

    return (
        <section className="form-card">

            <h2>
                {editingContact ? "Edit Kontak" : "Tambah Kontak"}
            </h2>

            <form onSubmit={handleSubmit}>

                <label>Nama Lengkap</label>

                <input
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <label>Email</label>

                <input
                    type="email"
                    placeholder="contoh@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <label>Kategori</label>

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="Teman">Teman</option>
                    <option value="Keluarga">Keluarga</option>
                    <option value="Kerja">Kerja</option>
                    <option value="Lainnya">Lainnya</option>
                </select>

                {error && (
                    <p className="error-text">{error}</p>
                )}

                <div className="form-buttons">

                    <button type="submit" className="primary-button">
                        {editingContact ? "Simpan Perubahan" : "Tambah Kontak"}
                    </button>

                    {editingContact && (
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={onCancel}
                        >
                            Batal
                        </button>
                    )}

                </div>

            </form>

        </section>
    );
}

export default ContactForm;
