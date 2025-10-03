import React, { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      className = '',
      hoverEffect = false,
      ...props
    },
    ref
  ) => {
    // Base classes
    let classes = 'bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm ';
    
    // Hover effect
    if (hoverEffect) {
      classes += 'hover:shadow-md transition-shadow ';
    }
    
    // Additional classes
    if (className) classes += className;
    
    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;