
import React from "react";
import ContactItem from "./ContactItem";
import { useTheme } from "../context/ThemeContext";

function ContactList({
    contacts,
    loading,
    error,
    retry,
    onEdit,
    onDelete
}) {

    const { theme } = useTheme();

    return (
        <section className={`list-card ${theme}`}>

            <h2>Daftar Kontak</h2>

            {loading ? (

                <div className="message">
                    <div className="spinner"></div>
                    <p>Memuat data kontak...</p>
                </div>

            ) : error ? (

                <div className="message error-box">
                    <p>{error}</p>

                    <button
                        className="retry-button"
                        onClick={retry}
                    >
                        Coba Lagi
                    </button>
                </div>

            ) : contacts.length === 0 ? (

                <div className="message">
                    <p>Belum ada kontak.</p>
                    <p>Silakan tambahkan kontak baru.</p>
                </div>

            ) : (

                <div className="contact-list">

                    {contacts.map(contact => (
                        <ContactItem
                            key={contact.id}
                            contact={contact}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}

                </div>

            )}

        </section>
    );
}

export default ContactList;
