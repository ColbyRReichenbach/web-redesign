import React from 'react';
import { motion } from 'framer-motion';
import { SERVICE_CATEGORIES } from '@/lib/mockData';
import { Leaf, Cpu, Layers } from 'lucide-react';

interface CategorySidebarProps {
    activeCategory: string;
    onSelect: (id: string) => void;
}

export const CategorySidebar: React.FC<CategorySidebarProps> = ({ activeCategory, onSelect }) => {
    return (
        <div className="sticky top-32 w-full">
            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-6 px-4">
                Service Menu
            </h3>

            <nav className="space-y-2">
                {SERVICE_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    const Icon = cat.aesthetic === 'cool' ? Cpu : (cat.id === 'packages' ? Layers : Leaf);

                    return (
                        <button
                            key={cat.id}
                            onClick={() => onSelect(cat.id)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 text-left group ${isActive
                                    ? 'bg-[#BFA078] text-white shadow-lg shadow-[#BFA078]/20'
                                    : 'hover:bg-[#FDFBF7] text-gray-500 hover:text-[#4A4A4A]'
                                }`}
                        >
                            <div className={`p-1.5 rounded-full transition-colors ${isActive
                                    ? 'bg-white/20 text-white'
                                    : 'bg-gray-100 text-gray-400 group-hover:bg-[#BFA078]/10 group-hover:text-[#BFA078]'
                                }`}>
                                <Icon className="w-4 h-4" />
                            </div>

                            <span className={`font-medium ${isActive ? 'font-sans' : 'font-serif italic'}`}>
                                {cat.label}
                            </span>

                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                                />
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Helper Text */}
            <div className="mt-12 px-4 py-6 bg-[#FDFBF7] rounded-2xl border border-[#E5E5E5]">
                <p className="text-xs text-gray-500 leading-relaxed">
                    <strong className="text-[#BFA078]">Note:</strong> Pricing and availability vary by location. Member rates are applied at checkout.
                </p>
            </div>
        </div>
    );
};
