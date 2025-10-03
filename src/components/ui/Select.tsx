import React, { SelectHTMLAttributes, forwardRef } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      icon,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const hasIcon = !!icon;
    
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={props.id} className="block text-sm font-medium text-gray-200 mb-2">
            {label}
          </label>
        )}
        
        <div className="relative">
          {hasIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {icon}
            </div>
          )}
          
          <select
            ref={ref}
            className={`
              w-full ${hasIcon ? 'pl-10' : 'pl-4'} pr-10 py-4 
              bg-white/5 border border-white/10 rounded-xl 
              text-white placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
              transition-all duration-300 appearance-none backdrop-blur-sm
              ${error ? 'border-red-400/50 focus:ring-red-500' : ''}
              ${className}
            `}
            {...props}
          >
            {children}
          </select>
          
          <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        
        {error && (
          <div className="mt-2 text-sm text-red-300 flex items-center">
            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;