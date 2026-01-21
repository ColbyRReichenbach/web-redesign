import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Checkbox: React.FC<InputProps> = ({ label, className = '', ...props }) => {
    return (
        <label className={`flex items-center space-x-2 cursor-pointer ${className}`}>
            <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-primary rounded border-gray-300 focus:ring-primary"
                {...props}
            />
            {label && <span className="text-gray-700">{label}</span>}
        </label>
    );
};

export const SearchInput: React.FC<InputProps> = ({ className = '', ...props }) => {
    return (
        <div className={`relative ${className}`}>
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </span>
            <input
                type="text"
                className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border border-gray-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                {...props}
            />
        </div>
    );
};
