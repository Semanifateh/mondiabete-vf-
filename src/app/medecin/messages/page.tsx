/* ***********************************************************
# Nom ........ :Page.tsx
# Description : Interface de messagerie permettant aux médecins
#               de communiquer avec leurs patients (affichage
#               des conversations, envoi et réception de messages)
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript (React / Next.js)
*********************************************************** */
"use client";

import React, { useState, useEffect } from 'react';
import { Send, Paperclip, Smile, MoreVertical, Search, ArrowLeft, Phone, Video, Mail, Trash2 } from 'lucide-react';
import { fetchCurrentUser, fetchMyPatients, fetchConversation, sendMessage as sendMessageApi } from "../../../lib/api";
import { Patient, User, Message } from './api';
// Définition du type local pour les messages dans le chat
interface ChatMessage {
  id: number; // identifiant du message
  sender: 'me' | 'them'; // indique si le message est envoyé ou reçu
  text: string; // contenu du message
  time: string; // heure d'envoi formatée
}

const MessagesPage = () => {
 // États principaux
  const [currentUser, setCurrentUser] = useState<User | null>(null); // Utilisateur connecté
  const [conversations, setConversations] = useState<Patient[]>([]); // Liste des patients (conversations)
  const [activeConversation, setActiveConversation] = useState<number | null>(null); // ID conversation active
  const [messages, setMessages] = useState<ChatMessage[]>([]); // Messages de la conversation active
  const [newMessage, setNewMessage] = useState(''); // Nouveau message à envoyer
  const [loading, setLoading] = useState(true); // Chargement en cours
  const [error, setError] = useState<string | null>(null);// Gestin des erreurs

  // Charger l'utilisateur courant et les patients
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const user = await fetchCurrentUser(); // API pour récupérer l'utilisateur connecté
        setCurrentUser(user);
        
        const patients = await fetchMyPatients();// API pour récupérer les patients
        setConversations(patients);
        
        setLoading(false);
      } catch (err) {
        setError('Erreur lors du chargement des données');
        setLoading(false);
        console.error(err);
      }
    };

    loadData();
  }, []);

  // Charger les messages quand une conversation est sélectionnée
  useEffect(() => {
    const loadMessages = async () => {
      if (!activeConversation || !currentUser) return;
      
      try {
        setLoading(true);
        const apiMessages = await fetchConversation(activeConversation);
        // Formatage des messages pour le composant
        const formattedMessages: ChatMessage[] = apiMessages.map(msg => ({
          id: msg.id,
          sender: msg.sender.id === currentUser.id ? 'me' : 'them',
          text: msg.content,
          time: new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
        
        setMessages(formattedMessages);
        setLoading(false);
      } catch (err) {
        setError('Erreur lors du chargement des messages');
        setLoading(false);
        console.error(err);
      }
    };

    loadMessages();
  }, [activeConversation, currentUser]);

  const handleSend = async () => {
    if (newMessage.trim() === '' || !activeConversation || !currentUser) return;

    try {
      // Envoyer le message via l'API
      const sentMessage = await sendMessageApi(activeConversation, newMessage.trim());
      
      // Mettre à jour l'état local
      setMessages(prev => [
        ...prev,
        {
          id: sentMessage.id,
          sender: 'me',
          text: sentMessage.content,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      
      setNewMessage('');
    } catch (err) {
      setError('Erreur lors de l\'envoi du message');
      console.error(err);
    }
  };
 // Génère les initiales à partir d'un nom
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };
// Affichage pendant le chargement
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Chargement en cours...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-lg text-red-500">{error}</div>
      </div>
    );
  }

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
          {conversations.map((patient) => (
            <div 
              key={patient.id}
              className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 ${
                activeConversation === patient.id ? 'bg-blue-50' : ''
              }`}
              onClick={() => setActiveConversation(patient.id)}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                {getInitials(`${patient.first_name} ${patient.last_name}`)}
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <h2 className="text-base font-semibold text-gray-900 truncate">
                    {patient.first_name} {patient.last_name}
                  </h2>
                  <span className="text-xs text-gray-500">
                    {/* Heure du dernier message serait implémentée ici */}
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <p className="text-sm text-gray-500 truncate">
                    {/* Dernier message serait implémenté ici */}
                  </p>
                  {/* Indicateur de messages non lus */}
                  {/* <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    2
                  </span> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat principal */}
      <div className="flex-1 flex flex-col hidden md:flex">
        {/* En-tête de conversation */}
        {activeConversation && (
          <>
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {conversations.find(p => p.id === activeConversation) && 
                    getInitials(
                      `${conversations.find(p => p.id === activeConversation)!.first_name} 
                      ${conversations.find(p => p.id === activeConversation)!.last_name}`
                    )}
                </div>
                <div className="ml-3">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {conversations.find(p => p.id === activeConversation)?.first_name}{' '}
                    {conversations.find(p => p.id === activeConversation)?.last_name}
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
          </>
        )}

        {!activeConversation && (
          <div className="flex-1 flex items-center justify-center bg-gray-100">
            <div className="text-center p-8">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700">Aucune conversation sélectionnée</h3>
              <p className="text-gray-500 mt-2">
                Sélectionnez un patient dans la liste pour commencer à discuter
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Vue pour mobile */}
      <div className="md:hidden flex-1 flex flex-col bg-gray-50">
        {activeConversation ? (
          <>
            <div className="flex items-center p-4 border-b border-gray-200 bg-white">
              <ArrowLeft 
                className="h-5 w-5 text-gray-600 cursor-pointer mr-3" 
                onClick={() => setActiveConversation(null)} 
              />
              <div className="flex-1 flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {conversations.find(p => p.id === activeConversation) && 
                    getInitials(
                      `${conversations.find(p => p.id === activeConversation)!.first_name} 
                      ${conversations.find(p => p.id === activeConversation)!.last_name}`
                    )}
                </div>
                <div className="ml-3">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {conversations.find(p => p.id === activeConversation)?.first_name}{' '}
                    {conversations.find(p => p.id === activeConversation)?.last_name}
                  </h2>
                </div>
              </div>
              <div className="flex space-x-4">
                <Phone className="h-5 w-5 text-gray-600 cursor-pointer" />
                <MoreVertical className="h-5 w-5 text-gray-600 cursor-pointer" />
              </div>
            </div>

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

            <div className="p-3 border-t border-gray-200 bg-white">
              <div className="flex items-center">
                <Paperclip className="h-5 w-5 text-gray-500 mr-2" />
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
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
          <div className="flex-1 overflow-y-auto">
            {conversations.map((patient) => (
              <div 
                key={patient.id}
                className="flex items-center p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                onClick={() => setActiveConversation(patient.id)}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {getInitials(`${patient.first_name} ${patient.last_name}`)}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <div className="flex justify-between">
                    <h2 className="font-semibold text-gray-900">
                      {patient.first_name} {patient.last_name}
                    </h2>
                    <span className="text-xs text-gray-500">
                      {/* Heure du dernier message serait implémentée ici */}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {/* Dernier message serait implémenté ici */}
                  </p>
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
