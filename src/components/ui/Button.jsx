import { forwardRef } from 'react';

export const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}, ref) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-header font-bold tracking-wider uppercase transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden group hover:scale-[1.03]';
  
  const variants = {
    primary: 'bg-brand-red text-white py-[1.125rem] px-8 hover:shadow-[0_0_20px_rgba(255,46,46,0.5)]',
    secondary: 'bg-transparent border-2 border-brand-red text-brand-red py-[1.125rem] px-8 hover:bg-brand-red hover:text-white',
    outline: 'bg-transparent border border-gray-600 text-white py-[1.125rem] px-8 hover:border-brand-blue hover:text-brand-blue',
    ghost: 'bg-transparent text-white hover:text-brand-red px-4 py-2'
  };

  const sizes = {
    sm: 'text-sm py-2 px-4',
    md: 'text-base',
    lg: 'text-lg py-4 px-10'
  };

  return (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {/* Animated Background Layer for Primary */}
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] z-0"></span>
      )}
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
});

Button.displayName = 'Button';
