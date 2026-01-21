import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';

interface PricingModalProps {
    isOpen: boolean;
    onClose: () => void;
    serviceTitle: string;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, serviceTitle }) => {
    // Disable body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            >
                {/* Backdrop Layer to catch clicks outside */}
                <div className="absolute inset-0" onClick={onClose} />

                {/* Modal Content */}
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-3xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-[#1C1C1E] text-white p-8 md:p-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-32 bg-[#BFA078] rounded-full blur-[100px] opacity-10 translate-x-1/2 -translate-y-1/2" />

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <p className="text-[#BFA078] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Transparent Pricing</p>
                        <h2 className="text-3xl md:text-4xl font-serif italic mb-2">{serviceTitle}</h2>
                        <p className="text-white/60 text-sm">Invest in your wellness routine.</p>
                    </div>

                    {/* Pricing Comparison */}
                    <div className="p-8 md:p-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                            {/* Member Card */}
                            <div className="relative p-6 rounded-2xl bg-white border border-[#BFA078]/30 shadow-lg shadow-[#BFA078]/5 overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-[#BFA078]" />
                                <div className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest text-[#BFA078] bg-[#BFA078]/10 px-3 py-1 rounded-full">
                                    Best Value
                                </div>

                                <h3 className="text-xl font-serif text-[#2A2A2A] mb-1">Member</h3>
                                <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider">Lifestyle Program</p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-bold text-[#2A2A2A]">$79.99</span>
                                        <span className="text-sm text-gray-400">/ 60 min</span>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-bold text-[#2A2A2A]">$109.99</span>
                                        <span className="text-sm text-gray-400">/ 90 min</span>
                                    </div>
                                </div>

                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3 text-sm text-gray-600">
                                        <Check className="w-4 h-4 text-[#BFA078]" /> Monthly Roll-over
                                    </li>
                                    <li className="flex items-center gap-3 text-sm text-gray-600">
                                        <Check className="w-4 h-4 text-[#BFA078]" /> 50% Off Add-ons
                                    </li>
                                </ul>

                                <div className="mt-8 pt-6 border-t border-gray-100">
                                    <p className="text-xs text-gray-400 leading-relaxed text-center">
                                        *Requires 6 or 12-month commitment.
                                    </p>
                                </div>
                            </div>

                            {/* Guest Card */}
                            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 opacity-90 hover:opacity-100 transition-opacity">
                                <h3 className="text-xl font-serif text-[#2A2A2A] mb-1">Guest</h3>
                                <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider">Single Session</p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-bold text-gray-600">$119.99</span>
                                        <span className="text-sm text-gray-400">/ 60 min</span>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-bold text-gray-600">$159.99</span>
                                        <span className="text-sm text-gray-400">/ 90 min</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 opacity-60">
                                    <li className="flex items-center gap-3 text-sm text-gray-500">
                                        <span className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-gray-400">‐</span> Standard Booking
                                    </li>
                                    <li className="flex items-center gap-3 text-sm text-gray-500">
                                        <span className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-gray-400">‐</span> Full Price Add-ons
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};
