import React, { useState, useEffect, useRef } from 'react';
import { BsSearch, BsThreeDotsVertical, BsEmojiSmile } from 'react-icons/bs';
import { MdAttachFile, MdSend } from 'react-icons/md';
import { BiMicrophone } from 'react-icons/bi';
import Message from './Message';

const ChatWindow = ({ activeChat, messages, onSendMessage }) => {
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (inputText.trim()) {
            onSendMessage(inputText);
            setInputText('');
        }
    };

    if (!activeChat) {
        return (
            <div className="chat-window empty-state">
                <div className="empty-state-content">
                    <h1 className="empty-titlet">WhatsApp Web</h1>
                    <p>Send and receive messages without keeping your phone online.</p>
                    <p>Use WhatsApp on up to 4 linked devices and 1 phone.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-window">
            <div className="chat-header">
                <div className="chat-header-info">
                    <img src={activeChat.avatar} alt={activeChat.name} className="avatar" />
                    <div className="header-text">
                        <h4>{activeChat.name}</h4>
                        <span>online</span>
                    </div>
                </div>
                <div className="chat-header-actions">
                    <button className="icon-btn"><BsSearch size={20} /></button>
                    <button className="icon-btn"><BsThreeDotsVertical size={20} /></button>
                </div>
            </div>

            <div className="messages-container">
                {messages.map((msg) => (
                    <Message key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form className="chat-input-area" onSubmit={handleSend}>
                <div className="input-actions-left">
                    <button type="button" className="icon-btn"><BsEmojiSmile size={24} /></button>
                    <button type="button" className="icon-btn"><MdAttachFile size={24} /></button>
                </div>
                <input
                    type="text"
                    placeholder="Type a message"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
                <div className="input-actions-right">
                    {inputText.trim() ? (
                        <button type="submit" className="icon-btn send-btn"><MdSend size={24} /></button>
                    ) : (
                        <button type="button" className="icon-btn"><BiMicrophone size={24} /></button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ChatWindow;
