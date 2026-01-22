import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyle = "px-8 py-3 uppercase tracking-widest text-xs font-semibold transition-all duration-500 ease-out flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-stone-100 text-neutral-900 hover:bg-neutral-800 hover:text-stone-100 border border-stone-100",
    outline: "bg-transparent text-stone-100 border border-stone-500 hover:border-stone-100 hover:bg-stone-100/10",
    ghost: "bg-transparent text-stone-400 hover:text-stone-100"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};