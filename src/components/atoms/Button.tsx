import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', fullWidth = false, className = '', children, ...props }) => {
    const baseStyles = "px-4 py-2 rounded transition-colors font-medium border";
    const variants = {
        primary: "bg-primary text-white border-primary hover:bg-opacity-90",
        secondary: "bg-secondary text-white border-secondary hover:bg-opacity-90",
        outline: "bg-transparent text-primary border-primary hover:bg-primary hover:text-white"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
