import React, { HTMLAttributes } from 'react';

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  icon?: React.ReactNode;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      children,
      variant = 'info',
      title,
      icon,
      className = '',
      ...props
    },
    ref
  ) => {
    // Base classes
    let classes = 'rounded-xl p-4 border backdrop-blur-sm ';
    
    // Variant classes
    switch (variant) {
      case 'success':
        classes += 'bg-green-500/15 border-green-400/30 text-green-200 ';
        break;
      case 'error':
        classes += 'bg-red-500/15 border-red-400/30 text-red-200 ';
        break;
      case 'warning':
        classes += 'bg-yellow-500/15 border-yellow-400/30 text-yellow-200 ';
        break;
      case 'info':
        classes += 'bg-blue-500/15 border-blue-400/30 text-blue-200 ';
        break;
    }
    
    // Additional classes
    if (className) classes += className;
    
    // Default icons
    const defaultIcons = {
      success: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      error: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      warning: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      info: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    };
    
    const alertIcon = icon || defaultIcons[variant];
    
    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        <div className="flex items-start">
          {alertIcon && (
            <div className="flex-shrink-0 mt-0.5">
              {alertIcon}
            </div>
          )}
          <div className="ml-3 flex-1">
            {title && (
              <h3 className={`text-sm font-medium ${variant === 'success' ? 'text-green-200' : variant === 'error' ? 'text-red-200' : variant === 'warning' ? 'text-yellow-200' : 'text-blue-200'}`}>
                {title}
              </h3>
            )}
            {children && (
              <div className={`mt-1 text-sm ${variant === 'success' ? 'text-green-300' : variant === 'error' ? 'text-red-300' : variant === 'warning' ? 'text-yellow-300' : 'text-blue-300'}`}>
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

Alert.displayName = 'Alert';

export default Alert;