import React from 'react';
import { Category } from '@/lib/mockData';

interface CategorySidebarProps {
    categories: Category[];
    selectedCategoryId: string;
    onSelectCategory: (id: string) => void;
}

export const CategorySidebar: React.FC<CategorySidebarProps> = ({ categories, selectedCategoryId, onSelectCategory }) => {
    return (
        <div className="flex flex-col w-full md:w-64 bg-gray-50 border-r border-gray-200 min-h-screen">
            <div className="p-4 border-b border-gray-200">
                <h3 className="font-bold text-lg text-secondary">Categories</h3>
            </div>
            <div className="flex flex-col">
                {categories.map((cat) => (
                    <button
                        key={cat.Id}
                        onClick={() => onSelectCategory(cat.Id)}
                        className={`
              text-left px-4 py-3 border-l-4 transition-colors font-medium
              ${selectedCategoryId === cat.Id
                                ? 'border-primary bg-white text-primary'
                                : 'border-transparent text-gray-600 hover:bg-gray-100'}
            `}
                    >
                        {cat.Name}
                    </button>
                ))}
            </div>
        </div>
    );
};
