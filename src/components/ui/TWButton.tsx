import React from 'react';

type TWButtonVariant = 'contained' | 'outlined' | 'ghost';
type TWButtonColor = 'primary' | 'error' | 'success' | 'inherit';
type TWButtonSize = 'sm' | 'md' | 'lg';

interface TWButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TWButtonVariant;
  color?: TWButtonColor;
  size?: TWButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variantColorMap: Record<TWButtonVariant, Record<TWButtonColor, string>> = {
  contained: {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600',
    error:   'bg-red-600 text-white hover:bg-red-700 border border-red-600',
    success: 'bg-green-600 text-white hover:bg-green-700 border border-green-600',
    inherit: 'bg-gray-200 text-gray-800 hover:bg-gray-300 border border-gray-200',
  },
  outlined: {
    primary: 'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50',
    error:   'bg-transparent text-red-600 border border-red-600 hover:bg-red-50',
    success: 'bg-transparent text-green-600 border border-green-600 hover:bg-green-50',
    inherit: 'bg-transparent text-gray-600 border border-gray-400 hover:bg-gray-50',
  },
  ghost: {
    primary: 'bg-transparent text-blue-600 hover:bg-blue-50 border border-transparent',
    error:   'bg-transparent text-red-600 hover:bg-red-50 border border-transparent',
    success: 'bg-transparent text-green-600 hover:bg-green-50 border border-transparent',
    inherit: 'bg-transparent text-gray-600 hover:bg-gray-100 border border-transparent',
  },
};

const sizeMap: Record<TWButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export const TWButton: React.FC<TWButtonProps> = ({
  variant = 'contained',
  color = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props
}) => {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 font-medium rounded-md
        transition-colors duration-150 outline-none
        focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantColorMap[variant][color]}
        ${sizeMap[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};