import React from 'react';
import Card from '@/components/ui/Card';

interface ChartWrapperProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

const ChartWrapper = ({ 
  title, 
  subtitle, 
  children, 
  actions,
  className = ''
}: ChartWrapperProps) => {
  return (
    <Card gradientBorder className={`p-6 ${className}`}>
      {(title || subtitle || actions) && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            {title && (
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {actions && (
            <div>
              {actions}
            </div>
          )}
        </div>
      )}
      <div className="h-80">
        {children}
      </div>
    </Card>
  );
};

export default ChartWrapper;