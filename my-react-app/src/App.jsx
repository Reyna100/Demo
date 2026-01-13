import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { contacts, initialMessages } from './data/mockData';
import './App.css';

function App() {
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState(initialMessages);

  const handleSelectChat = (contact) => {
    setActiveChat(contact);
  };

  const handleSendMessage = (text) => {
    if (!activeChat) return;

    const newMessage = {
      id: Date.now(),
      text,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => ({
      ...prev,
      [activeChat.id]: [...(prev[activeChat.id] || []), newMessage],
    }));
  };

  return (
    <div className="app-container">
      <div className="app-background-top"></div>
      <div className="app-content">
        <Sidebar
          contacts={contacts}
          activeChat={activeChat}
          onSelectChat={handleSelectChat}
        />
        <ChatWindow
          activeChat={activeChat}
          messages={activeChat ? messages[activeChat.id] || [] : []}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
}

export default App;
