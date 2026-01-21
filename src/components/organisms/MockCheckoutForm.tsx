'use client';

import React, { useState } from 'react';
import { Lock, CreditCard } from 'lucide-react';

interface MockCheckoutFormProps {
    onComplete: (details: any) => void;
}

export const MockCheckoutForm: React.FC<MockCheckoutFormProps> = ({ onComplete }) => {
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate processing delay
        setTimeout(() => {
            setIsProcessing(false);
            onComplete({
                orderId: `MH-${Math.floor(10000 + Math.random() * 90000)}`,
                email: 'colbyrreichenabch@gmail.com'
            });
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-6 text-[#BFA078]">
                    <Lock className="w-4 h-4" />
                    <h3 className="text-sm font-bold uppercase tracking-widest">Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-gray-400">First Name</label>
                        <input
                            type="text"
                            value="Colby"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Last Name</label>
                        <input
                            type="text"
                            value="Reichenbach"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Email Address</label>
                        <input
                            type="text"
                            value="colbyrreichenabch@gmail.com"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Phone Number</label>
                        <input
                            type="text"
                            value="(555) 123-4567"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-6 text-[#BFA078]">
                    <CreditCard className="w-4 h-4" />
                    <h3 className="text-sm font-bold uppercase tracking-widest">Payment Method</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Card Number</label>
                        <div className="relative">
                            <input
                                type="text"
                                value="•••• •••• •••• 4242"
                                readOnly
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none font-mono"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                <img src="https://cdn-icons-png.flaticon.com/512/196/196578.png" alt="Visa" className="h-6 opacity-50 grayscale" />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Expiration</label>
                        <input
                            type="text"
                            value="12/28"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none font-mono"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-gray-400">CVV</label>
                        <input
                            type="text"
                            value="•••"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none font-mono"
                        />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Billing Address</label>
                        <input
                            type="text"
                            value="123 Serenity Lane, San Antonio, TX 78209"
                            readOnly
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#2A2A2A] text-white py-5 rounded-xl font-bold uppercase tracking-widest hover:bg-black transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-xl shadow-black/10"
            >
                {isProcessing ? 'Processing...' : 'Confirm Booking'}
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
                <Lock className="w-3 h-3 inline mr-1" />
                Secure Mock Checkout
            </p>
        </form>
    );
};
