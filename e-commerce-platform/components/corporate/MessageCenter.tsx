
import React, { useState, useEffect } from 'react';
import type { Conversation } from '../../types';

interface MessageCenterProps {
    conversations: Conversation[];
    onSendMessage: (conversationId: number, text: string) => void;
    onMarkAsRead: (conversationId: number) => void;
}

export const MessageCenter: React.FC<MessageCenterProps> = ({ conversations, onSendMessage, onMarkAsRead }) => {
    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0] || null);
    const [replyText, setReplyText] = useState('');

    useEffect(() => {
        if (selectedConversation) {
            const updatedConversation = conversations.find(c => c.id === selectedConversation.id);
            setSelectedConversation(updatedConversation || null);
        } else if (conversations.length > 0) {
            setSelectedConversation(conversations[0]);
        }
    }, [conversations]);

    const handleSelectConversation = (conversation: Conversation) => {
        setSelectedConversation(conversation);
        if (conversation.unreadCount > 0) {
            onMarkAsRead(conversation.id);
        }
    };

    const handleSendReply = () => {
        if (!replyText.trim() || !selectedConversation) return;
        onSendMessage(selectedConversation.id, replyText);
        setReplyText('');
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            {/* Conversation List */}
            <div className="w-1/3 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-semibold">Gelen Kutusu</h3>
                </div>
                <ul className="overflow-y-auto">
                    {conversations.map(convo => (
                        <li key={convo.id}>
                            <button onClick={() => handleSelectConversation(convo)} className={`w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${selectedConversation?.id === convo.id ? 'bg-gray-100 dark:bg-gray-700' : ''}`}>
                                <div className="flex justify-between items-center">
                                    <p className="font-bold">{convo.customerName}</p>
                                    {convo.unreadCount > 0 && <span className="text-xs bg-red-500 text-white rounded-full px-2 py-1">{convo.unreadCount}</span>}
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 truncate">{convo.subject}</p>
                                <p className="text-xs text-gray-400 dark:text-gray-500 truncate mt-1">{convo.lastMessage}</p>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Message View */}
            <div className="w-2/3 flex flex-col">
                {selectedConversation ? (
                    <>
                        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                            <h4 className="font-semibold">{selectedConversation.customerName}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{selectedConversation.subject}</p>
                        </div>
                        <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-gray-50 dark:bg-gray-900">
                            {selectedConversation.messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-md p-3 rounded-lg ${msg.sender === 'user' ? 'bg-white dark:bg-gray-700 shadow' : 'bg-gold-500 text-black'}`}>
                                        <p>{msg.text}</p>
                                        <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-gray-400' : 'text-gray-800'}`}>{new Date(msg.timestamp).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex space-x-2">
                            <input 
                                type="text"
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
                                placeholder="Yanıtınızı yazın..."
                                className="flex-grow p-2 rounded-md border bg-white dark:bg-gray-700 dark:border-gray-600"
                            />
                            <button onClick={handleSendReply} className="px-4 py-2 bg-gold-500 text-black rounded-md hover:bg-gold-600">Gönder</button>
                        </div>
                    </>
                ) : (
                    <div className="flex-grow flex items-center justify-center text-gray-500">
                        Görüntülemek için bir konuşma seçin.
                    </div>
                )}
            </div>
        </div>
    );
};