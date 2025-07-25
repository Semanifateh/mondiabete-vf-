"use client";

import React, { useState } from 'react';
import { Send, Paperclip, Smile, MoreVertical, Search, ArrowLeft, Phone, Video, Mail, Trash2 } from 'lucide-react';

const MessagesPage = () => {
  const [activeChat, setActiveChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  
  // Exemple de données
  const conversations = [
    { 
      id: 1, 
      name: 'Alex Dupont', 
      avatar: 'AD', 
      lastMessage: 'Je t\'envoie le dossier demain', 
      time: '10:30', 
      unread: 2 
    },
    { 
      id: 2, 
      name: 'Équipe Marketing', 
      avatar: 'MK', 
      lastMessage: 'Réunion annulée', 
      time: '09:15', 
      unread: 0 
    },
    { 
      id: 3, 
      name: 'Sophie Martin', 
      avatar: 'SM', 
      lastMessage: 'As-tu vu le nouveau prototype?', 
      time: 'Hier', 
      unread: 0 
    },
  ];

  const messages = [
    { id: 1, sender: 'them', text: 'Salut! Comment avance le projet?', time: '10:15' },
    { id: 2, sender: 'me', text: 'Tout va bien, je termine la documentation', time: '10:20' },
    { id: 3, sender: 'them', text: 'Parfait, je t\'envoie le dossier demain', time: '10:30' },
    { id: 4, sender: 'me', text: 'Super, merci! On se parle demain alors 😊', time: '10:32' },
  ];

  const handleSend = () => {
    if (newMessage.trim() === '') return;
    // Logique d'envoi ici
    setNewMessage('');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col border-r border-gray-200 bg-white">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
          <div className="relative mt-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conversation) => (
            <div 
              key={conversation.id}
              className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 ${
                activeChat === conversation.id ? 'bg-blue-50' : ''
              }`}
              onClick={() => setActiveChat(conversation.id)}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                {conversation.avatar}
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <h2 className="text-base font-semibold text-gray-900 truncate">{conversation.name}</h2>
                  <span className="text-xs text-gray-500">{conversation.time}</span>
                </div>
                <div className="flex justify-between mt-1">
                  <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                  {conversation.unread > 0 && (
                    <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {conversation.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat principal */}
      <div className="flex-1 flex flex-col hidden md:flex">
        {/* En-tête de conversation */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center">
            <div className="md:hidden mr-2">
              <ArrowLeft className="h-5 w-5 text-gray-600 cursor-pointer" />
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
              {conversations.find(c => c.id === activeChat)?.avatar || 'AD'}
            </div>
            <div className="ml-3">
              <h2 className="text-lg font-semibold text-gray-900">
                {conversations.find(c => c.id === activeChat)?.name || 'Alex Dupont'}
              </h2>
              <p className="text-xs text-gray-500">En ligne</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <Phone className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-500" />
            <Video className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-500" />
            <Mail className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-500" />
            <MoreVertical className="h-5 w-5 text-gray-600 cursor-pointer hover:text-blue-500" />
          </div>
        </div>

        {/* Corps de la conversation */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === 'me' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.sender === 'me'
                      ? 'bg-blue-500 text-white rounded-tr-none'
                      : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'
                  }`}
                >
                  <p>{message.text}</p>
                  <div
                    className={`text-xs mt-1 ${
                      message.sender === 'me' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {message.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Zone de saisie */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center">
            <div className="flex space-x-2 mr-3">
              <Paperclip className="h-5 w-5 text-gray-500 cursor-pointer hover:text-blue-500" />
              <Smile className="h-5 w-5 text-gray-500 cursor-pointer hover:text-blue-500" />
            </div>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Écrivez un message..."
              className="flex-1 border border-gray-300 rounded-full py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              disabled={!newMessage.trim()}
              className={`ml-3 p-2 rounded-full ${
                newMessage.trim()
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Vue pour mobile */}
      <div className="md:hidden flex-1 flex flex-col bg-gray-50">
        {activeChat ? (
          <>
            {/* En-tête mobile */}
            <div className="flex items-center p-4 border-b border-gray-200 bg-white">
              <ArrowLeft 
                className="h-5 w-5 text-gray-600 cursor-pointer mr-3" 
                onClick={() => setActiveChat(null)} 
              />
              <div className="flex-1 flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {conversations.find(c => c.id === activeChat)?.avatar || 'AD'}
                </div>
                <div className="ml-3">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {conversations.find(c => c.id === activeChat)?.name || 'Alex Dupont'}
                  </h2>
                </div>
              </div>
              <div className="flex space-x-4">
                <Phone className="h-5 w-5 text-gray-600 cursor-pointer" />
                <MoreVertical className="h-5 w-5 text-gray-600 cursor-pointer" />
              </div>
            </div>

            {/* Corps mobile */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === 'me' ? 'justify-end' : 'justify-start'
                  } mb-4`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-2xl ${
                      message.sender === 'me'
                        ? 'bg-blue-500 text-white rounded-tr-none'
                        : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'
                    }`}
                  >
                    <p>{message.text}</p>
                    <div
                      className={`text-xs mt-1 ${
                        message.sender === 'me' ? 'text-blue-100' : 'text-gray-500'
                      }`}
                    >
                      {message.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Zone de saisie mobile */}
            <div className="p-3 border-t border-gray-200 bg-white">
              <div className="flex items-center">
                <Paperclip className="h-5 w-5 text-gray-500 mr-2" />
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Message..."
                  className="flex-1 border border-gray-300 rounded-full py-2 px-4"
                />
                <button
                  onClick={handleSend}
                  disabled={!newMessage.trim()}
                  className={`ml-2 p-2 rounded-full ${
                    newMessage.trim()
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          // Liste des conversations en mode mobile
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div 
                key={conversation.id}
                className="flex items-center p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                onClick={() => setActiveChat(conversation.id)}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {conversation.avatar}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <div className="flex justify-between">
                    <h2 className="font-semibold text-gray-900">{conversation.name}</h2>
                    <span className="text-xs text-gray-500">{conversation.time}</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;
