import React from 'react';
import { IconDocumentText } from './Icon';
import { FaPassport } from 'react-icons/fa';

export const Header: React.FC = () => {
  return (
    <header className="bg-base-200/50 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <FaPassport className="w-10 h-10 text-brand-secondary" />
            <h1 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
              Passport data Extractor
            </h1>
          </div>
          <span className="text-sm font-medium text-brand-secondary">Powered by Eng IHEB MESSAADIA</span>
        </div>
      </div>
    </header>
  );
};
