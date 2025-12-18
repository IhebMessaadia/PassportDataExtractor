
import React from 'react';
import { IconAlertTriangle } from './Icon';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative my-6" role="alert">
      <div className="flex items-center">
        <IconAlertTriangle className="w-6 h-6 mr-3 text-red-400" />
        <div>
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{message}</span>
        </div>
      </div>
    </div>
  );
};
