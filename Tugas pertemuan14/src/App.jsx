
import React, { useState } from "react";

import Header from "./Components/Header";
import ContactForm from "./Components/ContactForm";
import ContactList from "./Components/ContactList";

import useContacts from "./hooks/useContacts";
import { ThemeProvider } from "./Context/ThemeContext";

import "./style.css";

function ContactApp() {

    const {
        contacts,
        loading,
        error,
        addContact,
        editContact,
        deleteContact,
        retry
    } = useContacts();

    const [editingContact, setEditingContact] = useState(null);

    const handleEdit = (contact) => {
        setEditingContact(contact);
    };

    const handleSaveEdit = (contact) => {
        editContact(contact);
        setEditingContact(null);
    };

    const handleDelete = (id) => {

        const konfirmasi = window.confirm(
            "Apakah Anda yakin ingin menghapus kontak ini?"
        );

        if (konfirmasi) {
            deleteContact(id);

            if (editingContact?.id === id) {
                setEditingContact(null);
            }
        }
    };

    return (
        <div className="container">

            <Header />

            <main className="main-content">

                <ContactForm
                    onAdd={addContact}
                    onEdit={handleSaveEdit}
                    editingContact={editingContact}
                    onCancel={() => setEditingContact(null)}
                />

                <ContactList
                    contacts={contacts}
                    loading={loading}
                    error={error}
                    retry={retry}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </main>

            <footer className="footer">
                <p>
                    &copy; 2026 Buku Kontak Interaktif.
                    Dibuat dengan React.
                </p>
            </footer>

        </div>
    );
}

function App() {
    return (
        <ThemeProvider>
            <ContactApp />
        </ThemeProvider>
    );
}

export default App;
