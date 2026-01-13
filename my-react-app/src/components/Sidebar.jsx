import React, { useState } from 'react';
import { BsThreeDotsVertical, BsChatLeftTextFill, BsSearch } from 'react-icons/bs';
import { BiSolidUserCircle } from 'react-icons/bi';
import ContactItem from './ContactItem';

const Sidebar = ({ contacts, activeChat, onSelectChat }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredContacts = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="user-avatar">
                    <BiSolidUserCircle size={40} color="#54656f" />
                </div>
                <div className="sidebar-actions">
                    <button className="icon-btn">
                        <BsChatLeftTextFill size={20} />
                    </button>
                    <button className="icon-btn">
                        <BsThreeDotsVertical size={20} />
                    </button>
                </div>
            </div>

            <div className="search-container">
                <div className="search-bar">
                    <BsSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search or start new chat"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="contacts-list">
                {filteredContacts.map((contact) => (
                    <ContactItem
                        key={contact.id}
                        contact={contact}
                        isActive={activeChat?.id === contact.id}
                        onClick={onSelectChat}
                    />
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
