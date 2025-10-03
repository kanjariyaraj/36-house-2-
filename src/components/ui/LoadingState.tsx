import React from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Card from '@/components/ui/Card';

interface LoadingStateProps {
  type?: 'fullscreen' | 'inline' | 'card';
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const LoadingState = ({ 
  type = 'inline', 
  message = 'Loading...', 
  size = 'md' 
}: LoadingStateProps) => {
  const spinnerSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md';
  
  if (type === 'fullscreen') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="text-center">
          <LoadingSpinner size={spinnerSize} className="text-white mx-auto" />
          {message && (
            <p className="mt-4 text-white text-lg font-medium">{message}</p>
          )}
        </div>
      </div>
    );
  }
  
  if (type === 'card') {
    return (
      <Card className="p-8 text-center">
        <LoadingSpinner size={spinnerSize} className="mx-auto" />
        {message && (
          <p className="mt-4 text-gray-700 dark:text-gray-300">{message}</p>
        )}
      </Card>
    );
  }
  
  return (
    <div className="flex items-center justify-center py-8">
      <LoadingSpinner size={spinnerSize} />
      {message && (
        <span className="ml-3 text-gray-700 dark:text-gray-300">{message}</span>
      )}
    </div>
  );
};

export default LoadingState;