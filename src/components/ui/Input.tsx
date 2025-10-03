import React, { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  showPasswordToggle?: boolean;
  onPasswordToggle?: () => void;
  isPasswordVisible?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      icon,
      showPasswordToggle = false,
      onPasswordToggle,
      isPasswordVisible = false,
      className = '',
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
          
          <input
            ref={ref}
            className={`
              w-full ${hasIcon ? 'pl-10' : 'pl-4'} pr-4 py-4 
              bg-white/5 border border-white/10 rounded-xl 
              text-white placeholder-gray-400 
              focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
              transition-all duration-300 backdrop-blur-sm
              ${error ? 'border-red-400/50 focus:ring-red-500' : ''}
              ${className}
            `}
            {...props}
            type={props.type === 'password' && isPasswordVisible ? 'text' : props.type}
          />
          
          {showPasswordToggle && props.type === 'password' && (
            <button
              type="button"
              onClick={onPasswordToggle}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            >
              <svg 
                className="h-5 w-5 text-gray-400 hover:text-gray-300 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {isPasswordVisible ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                )}
              </svg>
            </button>
          )}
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

Input.displayName = 'Input';

export default Input;