import React from 'react';
import { Service } from '@/lib/mockData';
import { Checkbox } from '@/components/atoms/Input';
import { Badge } from '@/components/atoms/Badge';

interface ServiceCardProps {
    service: Service;
    isSelected: boolean;
    onToggle: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, isSelected, onToggle }) => {
    return (
        <div className={`
      flex flex-row items-stretch p-4 border-b border-l border-r border-[#E0E0E0] bg-white 
      ${isSelected ? 'bg-orange-50' : ''}
    `}>
            {/* Left Column: Name and Description */}
            <div className="flex-grow flex flex-col justify-center pr-4 w-7/12">
                <h5 className="text-[17.5px] font-bold text-[#3B1E17] leading-tight mb-1">
                    {service.Name}
                </h5>
                {service.Description && (
                    <div className="mt-1">
                        <Badge variant="danger">{service.Description}</Badge>
                    </div>
                )}
            </div>

            {/* Middle Column: Spacer (for later use or alignment) */}
            <div className="hidden md:block w-2/12"></div>

            {/* Right Column: Price and Checkbox */}
            <div className="flex flex-row items-center justify-end w-3/12 space-x-4">
                <div className="text-right">
                    {service.SalePrice ? (
                        <div className="flex flex-col items-end">
                            {/* <span className="text-xs text-gray-400 line-through">${service.Price}</span> */}
                            <span className="text-[17.5px] font-medium text-[#3B1E17]">${service.SalePrice}</span>
                        </div>
                    ) : (
                        <span className="text-[17.5px] font-medium text-[#3B1E17]">${service.Price}</span>
                    )}
                </div>
                <div>
                    <Checkbox
                        checked={isSelected}
                        onChange={() => onToggle(service.Id)}
                    />
                </div>
            </div>
        </div>
    );
};
