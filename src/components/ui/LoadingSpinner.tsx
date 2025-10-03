import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LoadingSpinner = ({ size = 'md', className = '' }: LoadingSpinnerProps) => {
  // Size classes
  let sizeClasses = '';
  switch (size) {
    case 'sm':
      sizeClasses = 'h-6 w-6 border-2';
      break;
    case 'md':
      sizeClasses = 'h-12 w-12 border-4';
      break;
    case 'lg':
      sizeClasses = 'h-16 w-16 border-4';
      break;
  }
  
  const classes = `${sizeClasses} rounded-full border-t-transparent border-current animate-spin ${className}`;
  
  return (
    <div className="flex justify-center items-center">
      <div className={classes} />
    </div>
  );
};

export default LoadingSpinner;