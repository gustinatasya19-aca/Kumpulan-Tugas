
import React from "react";

function ContactItem({ contact, onEdit, onDelete }) {

    return (
        <div className="contact-item">

            <div className="avatar">
                {contact.name.charAt(0).toUpperCase()}
            </div>

            <div className="contact-info">

                <h3>{contact.name}</h3>

                <p>{contact.email}</p>

                <span className="category">
                    {contact.category}
                </span>

            </div>

            <div className="contact-actions">

                <button
                    className="edit-button"
                    onClick={() => onEdit(contact)}
                >
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(contact.id)}
                >
                    Hapus
                </button>

            </div>

        </div>
    );
}

export default ContactItem;
