import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { SendIcon, SearchIcon, PaperclipIcon, SmileIcon, MoreVerticalIcon, PhoneIcon, VideoIcon } from 'lucide-react';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
export default function Messages() {
  const {
    isAuthenticated
  } = useAuth();
  const [selectedChat, setSelectedChat] = useState(1);
  const [messageText, setMessageText] = useState('');
  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }
  const chats = [{
    id: 1,
    name: 'Tech Solutions HR',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
    lastMessage: 'Intervyuga taklif qilamiz',
    time: '10:30',
    unread: 2,
    online: true
  }, {
    id: 2,
    name: 'Creative Agency',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
    lastMessage: "Portfolio ko'rib chiqdik",
    time: 'Kecha',
    unread: 0,
    online: false
  }, {
    id: 3,
    name: 'Global Systems',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    lastMessage: 'Ariza holati yangilandi',
    time: '3 kun oldin',
    unread: 0,
    online: true
  }];
  const messages = [{
    id: 1,
    sender: 'Tech Solutions HR',
    text: "Assalomu alaykum! Arizangiz ko'rib chiqildi.",
    time: '10:00',
    isOwn: false
  }, {
    id: 2,
    sender: 'Me',
    text: 'Rahmat! Juda xursandman.',
    time: '10:15',
    isOwn: true
  }, {
    id: 3,
    sender: 'Tech Solutions HR',
    text: 'Ertaga soat 14:00 da intervyuga taklif qilamiz. Qulay vaqt?',
    time: '10:30',
    isOwn: false
  }];
  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Add message logic here
      setMessageText('');
    }
  };
  return <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950">
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden" style={{
        height: 'calc(100vh - 12rem)'
      }}>
          <div className="flex h-full">
            {/* Chat List */}
            <div className="w-full md:w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
              {/* Search */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" placeholder="Qidirish..." className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white" />
                </div>
              </div>
              {/* Chat List */}
              <div className="flex-1 overflow-y-auto">
                {chats.map(chat => <motion.div key={chat.id} whileHover={{
                backgroundColor: 'rgba(59, 130, 246, 0.05)'
              }} onClick={() => setSelectedChat(chat.id)} className={`p-4 cursor-pointer border-b border-gray-200 dark:border-gray-700 ${selectedChat === chat.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover" />
                        {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                            {chat.name}
                          </h3>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {chat.time}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                            {chat.lastMessage}
                          </p>
                          {chat.unread > 0 && <span className="ml-2 px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
                              {chat.unread}
                            </span>}
                        </div>
                      </div>
                    </div>
                  </motion.div>)}
              </div>
            </div>
            {/* Chat Area */}
            <div className="hidden md:flex flex-col flex-1">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={chats.find(c => c.id === selectedChat)?.avatar} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {chats.find(c => c.id === selectedChat)?.name}
                    </h3>
                    <p className="text-sm text-green-500">Onlayn</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                    <PhoneIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                    <VideoIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                    <MoreVerticalIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(message => <motion.div key={message.id} initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md ${message.isOwn ? 'order-2' : 'order-1'}`}>
                      <div className={`px-4 py-2 rounded-2xl ${message.isOwn ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'}`}>
                        <p>{message.text}</p>
                      </div>
                      <p className={`text-xs text-gray-500 dark:text-gray-400 mt-1 ${message.isOwn ? 'text-right' : 'text-left'}`}>
                        {message.time}
                      </p>
                    </div>
                  </motion.div>)}
              </div>
              {/* Message Input */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                    <PaperclipIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <input type="text" value={messageText} onChange={e => setMessageText(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSendMessage()} placeholder="Xabar yozing..." className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white" />
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                    <SmileIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <motion.button whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} onClick={handleSendMessage} className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
                    <SendIcon className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>;
}