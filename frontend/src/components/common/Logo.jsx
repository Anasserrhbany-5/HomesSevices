import React from 'react';
const Logo = ({ size = 'xl', className = '' }) => {
  const sizeClasses = {
    small: 'text-lg',
    default: 'text-2xl',
    large: 'text-3xl',
    xl: 'text-4xl'
  };
  const iconSizeClasses = {
    small: 'w-6 h-6',
    default: 'w-8 h-8',
    large: 'w-10 h-10',
    xl: 'w-12 h-12'
  };
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`${iconSizeClasses[size]} rounded-lg overflow-hidden shadow-lg`}> 
        <img
          src="/logo.png"
          alt="HomeServices Logo"
          className="w-full h-full object-cover"
        />
      </div>
      <span className={`font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent ${sizeClasses[size]}`}>
        HomeServices
      </span>
    </div>
  );
};
export default Logo;