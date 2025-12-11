import React from 'react';

interface StatusMessageProps {
  type: 'success' | 'error' | 'info' | 'loading';
  message: string;
  className?: string;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({
  type,
  message,
  className = '',
}) => {
  const baseStyles = 'p-4 rounded-lg border';
  
  const typeStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    loading: 'bg-gray-50 border-gray-200 text-gray-800',
  };

  return (
    <div className={`${baseStyles} ${typeStyles[type]} ${className}`}>
      {type === 'loading' && (
        <div className="flex items-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-800 border-t-transparent"></div>
          <span>{message}</span>
        </div>
      )}
      {type !== 'loading' && <span>{message}</span>}
    </div>
  );
};

