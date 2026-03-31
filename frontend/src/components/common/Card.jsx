import React from 'react';
const Card = ({
  children,
  className = '',
  shadow = true,
  rounded = true,
  hover = true,
  padding = 'p-6',
  ...props
}) => {
  const baseClasses = 'bg-white border border-gray-100';
  const shadowClass = shadow ? 'shadow-lg hover:shadow-xl' : '';
  const roundedClass = rounded ? 'rounded-2xl' : '';
  const hoverClass = hover ? 'transition-all duration-300 hover:-translate-y-1' : '';
  const paddingClass = padding;
  const classes = `${baseClasses} ${shadowClass} ${roundedClass} ${hoverClass} ${paddingClass} ${className}`;
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};
export default Card;