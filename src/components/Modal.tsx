import React, { useState } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded shadow-lg w-1/3">
        <header className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl">{title}</h2>
          <button onClick={onClose} aria-label="Close modal">&times;</button>
        </header>
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;