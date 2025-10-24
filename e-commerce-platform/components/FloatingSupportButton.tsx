
import React from 'react';

interface FloatingSupportButtonProps {
  onClick: () => void;
}

const MessageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);


export const FloatingSupportButton: React.FC<FloatingSupportButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-6 right-6 bg-gold-500 hover:bg-gold-600 text-black rounded-full p-4 shadow-lg transform hover:scale-110 transition-transform duration-200 z-40"
            aria-label="Open support chat"
        >
            <MessageIcon />
        </button>
    );
};