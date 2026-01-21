
import React from 'react';
import { Calendar, Clock, MapPin, Tag } from 'lucide-react';
import { Service } from '@/data/services';
import { RetreatLocation } from '@/data/mockLocations';

interface OrderSummaryProps {
    service: Service;
    location: RetreatLocation;
    date: string;
    time: string;
    membershipSelected?: boolean;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
    service,
    location,
    date,
    time,
    membershipSelected = false
}) => {
    // Basic math mock
    const basePrice = 120; // Default if not in pricing
    const price = basePrice;
    const taxes = price * 0.0825;
    const total = price + taxes;

    return (
        <div className="bg-white rounded-3xl border border-[#EEE] p-8 sticky top-32 shadow-sm">
            <h2 className="text-xl font-serif italic mb-6">Booking Summary</h2>

            <div className="space-y-6">
                {/* Service Details */}
                <div className="flex gap-4">
                    <div className="w-16 h-16 bg-[#FDFBF7] rounded-xl flex items-center justify-center text-[#BFA078]">
                        <Tag className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-serif text-[#2A2A2A]">{service.title}</h3>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">60 Minutes</p>
                    </div>
                </div>

                <hr className="border-[#F9F9F9]" />

                {/* Logistics */}
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#BFA078] mt-0.5" />
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Location</p>
                            <p className="text-sm font-medium">{location.name}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 text-[#BFA078] mt-0.5" />
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Date</p>
                            <p className="text-sm font-medium">{date}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-[#BFA078] mt-0.5" />
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Time</p>
                            <p className="text-sm font-medium">{time}</p>
                        </div>
                    </div>
                </div>

                <hr className="border-[#F9F9F9]" />

                {/* Pricing Table */}
                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Service Subtotal</span>
                        <span className="font-medium">${price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Taxes & Fees</span>
                        <span className="font-medium">${taxes.toFixed(2)}</span>
                    </div>

                    {membershipSelected && (
                        <div className="flex justify-between text-sm text-green-600 font-medium">
                            <span>Member Discount</span>
                            <span>-$20.00</span>
                        </div>
                    )}

                    <div className="pt-4 border-t border-[#F9F9F9] flex justify-between items-end">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Total</span>
                        <span className="text-2xl font-serif text-[#BFA078]">${(total - (membershipSelected ? 20 : 0)).toFixed(2)}</span>
                    </div>
                </div>

                <p className="text-[10px] text-gray-400 leading-relaxed text-center mt-6">
                    By completing this booking, you agree to our 24-hour cancellation policy.
                </p>
            </div>
        </div>
    );
};
