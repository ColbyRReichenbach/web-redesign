import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'danger' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'danger' }) => {
    // Styles based on "*Introductory rate..." text color #C00000
    const styles = variant === 'danger' ? 'text-[#C00000]' : 'text-gray-600';

    return (
        <span className={`text-[0.7em] ${styles}`}>
            {children}
        </span>
    );
};
