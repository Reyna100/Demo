import React from 'react';
import { BsCheckAll } from 'react-icons/bs';

const Message = ({ message }) => {
    const isSent = message.sender === 'me';

    return (
        <div className={`message-wrapper ${isSent ? 'sent' : 'received'}`}>
            <div className="message-bubble">
                <p className="message-text">{message.text}</p>
                <div className="message-meta">
                    <span className="message-time">{message.time}</span>
                    {isSent && <BsCheckAll className="message-status" size={16} />}
                </div>
            </div>
        </div>
    );
};

export default Message;
