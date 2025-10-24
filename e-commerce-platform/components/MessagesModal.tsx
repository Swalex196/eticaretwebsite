
import React, { useState, useEffect, useRef } from 'react';
import type { Conversation } from '../types';

interface MessagesModalProps {
    isOpen: boolean;
    onClose: () => void;
    conversation: Conversation | null;
    onSendMessage: (text: string) => void;
}

export const MessagesModal: React.FC<MessagesModalProps> = ({ isOpen, onClose, conversation, onSendMessage }) => {
    const [userInput, setUserInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [isOpen]);

    useEffect(scrollToBottom, [conversation?.messages]);

    const handleSend = async () => {
        if (!userInput.trim()) return;
        console.log('MessagesModal handleSend called:', userInput);
        onSendMessage(userInput);
        setUserInput('');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end justify-end p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md h-[70vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
                    <h3 className="font-bold text-lg">Destek</h3>
                     <button onClick={onClose} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div className="flex-grow p-4 overflow-y-auto space-y-4">
                    {conversation ? (
                        conversation.messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`px-4 py-2 rounded-2xl max-w-xs ${msg.sender === 'user' ? 'bg-gold-500 text-black' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                         <div className="flex items-center justify-center h-full text-gray-500">
                            Konuşma bulunamadı.
                        </div>
                    )}
                     <div ref={messagesEndRef} />
                </div>
                <div className="p-4 border-t dark:border-gray-700 flex">
                    <input 
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Mesajınızı yazın..."
                        className="flex-grow p-2 rounded-l-md border dark:border-gray-600 dark:bg-gray-700 focus:outline-none"
                        disabled={false}
                    />
                    <button onClick={handleSend} className="px-4 py-2 bg-gold-500 text-black rounded-r-md hover:bg-gold-600 disabled:opacity-50" disabled={!userInput.trim()}>
                        Gönder
                    </button>
                </div>
            </div>
        </div>
    );
};