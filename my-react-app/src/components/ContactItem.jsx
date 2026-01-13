import React from 'react';

const ContactItem = ({ contact, isActive, onClick }) => {
    return (
        <div
            className={`contact-item ${isActive ? 'active' : ''}`}
            onClick={() => onClick(contact)}
        >
            <img src={contact.avatar} alt={contact.name} className="avatar" />
            <div className="contact-info">
                <div className="contact-header">
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-time">{contact.time}</span>
                </div>
                <div className="contact-footer">
                    <span className="last-message">{contact.lastMessage}</span>
                    {contact.unread > 0 && (
                        <span className="unread-badge">{contact.unread}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactItem;
