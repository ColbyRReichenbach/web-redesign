
import React, { useState } from 'react';
import { CreditCard, Lock, ShieldCheck, User, Mail, Phone, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface CheckoutFormProps {
    onComplete: (details: any) => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        zip: '',
        saveInfo: true
    });

    const isStep1Valid = formData.firstName && formData.lastName && formData.email && formData.phone;

    return (
        <div className="space-y-12 pb-24">

            {/* Step 1: Guest Details */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-[#BFA078] text-white flex items-center justify-center font-bold text-sm">1</div>
                    <h2 className="text-2xl font-serif italic text-[#2A2A2A]">Guest Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">First Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                            <input
                                type="text"
                                placeholder="E.g. Jane"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#BFA078] transition-all"
                                value={formData.firstName}
                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">Last Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                            <input
                                type="text"
                                placeholder="E.g. Smith"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#BFA078] transition-all"
                                value={formData.lastName}
                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                            <input
                                type="email"
                                placeholder="jane.smith@example.com"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#BFA078] transition-all"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                            <input
                                type="tel"
                                placeholder="(555) 000-0000"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#BFA078] transition-all"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Step 2: Payment Details (Mock) */}
            <section className={`transition-all duration-700 ${isStep1Valid ? 'opacity-100 translate-y-0' : 'opacity-30 pointer-events-none translate-y-4'}`}>
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-[#BFA078] text-white flex items-center justify-center font-bold text-sm">2</div>
                    <h2 className="text-2xl font-serif italic text-[#2A2A2A]">Payment Information</h2>
                </div>

                <div className="bg-[#FDFBF7] border border-[#EEE] rounded-3xl p-8 space-y-6">
                    <div className="flex items-start gap-4 p-4 bg-white border border-[#EEE] rounded-2xl mb-8">
                        <ShieldCheck className="w-6 h-6 text-green-500 mt-1" />
                        <div>
                            <p className="font-bold text-sm">Secure Transaction</p>
                            <p className="text-xs text-gray-400">Your information is encrypted and processed securely. We do not store full card details.</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">Credit Card Number</label>
                        <div className="relative">
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                            <input
                                type="text"
                                placeholder="0000 0000 0000 0000"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#BFA078] transition-all"
                                value={formData.cardNumber}
                                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">Expiry (MM/YY)</label>
                            <input
                                type="text"
                                placeholder="MM/YY"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 px-4 focus:outline-none focus:border-[#BFA078] transition-all text-center"
                                value={formData.expiry}
                                onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">CVV</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    placeholder="***"
                                    className="w-full bg-white border border-[#EEE] rounded-xl py-4 px-4 focus:outline-none focus:border-[#BFA078] transition-all text-center"
                                    value={formData.cvv}
                                    onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                                />
                                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-300" />
                            </div>
                        </div>
                        <div className="space-y-2 col-span-2 lg:col-span-1">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 block ml-1">Billing Zip</label>
                            <input
                                type="text"
                                placeholder="00000"
                                className="w-full bg-white border border-[#EEE] rounded-xl py-4 px-4 focus:outline-none focus:border-[#BFA078] transition-all text-center"
                                value={formData.zip}
                                onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-4">
                        <input
                            type="checkbox"
                            id="save"
                            checked={formData.saveInfo}
                            onChange={(e) => setFormData({ ...formData, saveInfo: e.target.checked })}
                            className="w-4 h-4 accent-[#BFA078]"
                        />
                        <label htmlFor="save" className="text-xs text-gray-500">Save my details for future bookings</label>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-4">
                    <button
                        onClick={() => onComplete(formData)}
                        className="w-full bg-[#BFA078] text-white py-5 rounded-full font-bold uppercase tracking-widest text-sm shadow-xl shadow-[#BFA078]/20 hover:bg-[#A88C66] transition-all"
                    >
                        Confirm & Complete Booking
                    </button>
                    <p className="flex items-center gap-2 text-[10px] text-gray-400 font-medium">
                        <ShieldCheck className="w-3 h-3 text-[#BFA078]" /> 100% SECURE CHECKOUT
                    </p>
                </div>
            </section>
        </div>
    );
};
