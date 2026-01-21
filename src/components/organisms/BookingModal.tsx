import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronRight, Calendar as CalendarIcon, Clock, ChevronLeft, ArrowRight, User } from 'lucide-react';
// import { Service } from '@/lib/mockData'; // Removing specific dependency
import { useZenotiBooking } from '@/hooks/useZenotiBooking';
import { motion, AnimatePresence } from 'framer-motion';

// Define a compatible interface for the modal
interface BookingService {
    id: string;
    title?: string;
    Name?: string;
    price?: number;
    Price?: number;
    duration?: number;
    Duration?: number;
}

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: any; // Using any to be flexible between legacy and new data types for now
    centerId: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, service, centerId }) => {
    if (!isOpen || !service) return null;

    // Normalize Service Data
    const serviceId = service.id || service.Id;
    const serviceName = service.title || service.Name;
    const servicePrice = service.price || service.Price || 0;
    const serviceDuration = service.duration || service.Duration || 60;

    const {
        selectedDate,
        selectedSlot,
        days,
        slots,
        selectDate,
        selectSlot,
        checkoutUrl,
        providerPreference,
        setProviderPreference
    } = useZenotiBooking(serviceId, centerId);

    // Filter slots by time of day for better UI
    const morningSlots = slots.filter(s => s.date.getHours() < 12);
    const afternoonSlots = slots.filter(s => s.date.getHours() >= 12 && s.date.getHours() < 17);
    const eveningSlots = slots.filter(s => s.date.getHours() >= 17);

    // Disable body scroll when modal is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative w-full max-w-4xl bg-[#FDFBF7] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                >
                    {/* Left Panel: Summary */}
                    <div className="w-full md:w-1/3 bg-[#2A2A2A] text-white p-8 flex flex-col justify-between">
                        <div>
                            <button onClick={onClose} className="md:hidden absolute top-4 right-4 text-white/60 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>

                            <h2 className="text-3xl font-serif italic mb-6">Your Sanctuary Awaits</h2>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-[#BFA078] text-xs font-bold uppercase tracking-widest mb-1">Selected Service</p>
                                    <h3 className="text-xl font-medium">{serviceName}</h3>
                                    <p className="text-white/60 text-sm mt-1">{serviceDuration} Minutes • ${servicePrice}</p>
                                </div>

                                <div className="pt-6 border-t border-white/10">
                                    <p className="text-[#BFA078] text-xs font-bold uppercase tracking-widest mb-1">Date & Time</p>
                                    <div className="flex items-center gap-2 mb-1">
                                        <CalendarIcon className="w-4 h-4 text-white/60" />
                                        <span className="text-lg">
                                            {selectedDate.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 min-h-[24px]">
                                        <Clock className="w-4 h-4 text-white/60" />
                                        <span className={`text-lg transition-all ${selectedSlot ? 'text-white' : 'text-white/30 italic'}`}>
                                            {selectedSlot ? selectedSlot.time : 'Select a time'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Handoff Button (Mobile only shown here if needed, but usually sticky bottom) */}
                        <div className="hidden md:block">
                            <p className="text-white/40 text-xs text-center mb-4">
                                Review and finalize your booking details in the next step.
                            </p>
                        </div>
                    </div>

                    {/* Right Panel: Selection */}
                    <div className="w-full md:w-2/3 p-6 md:p-8 overflow-y-auto bg-white/50 relative">
                        <button onClick={onClose} className="hidden md:block absolute top-6 right-6 text-gray-400 hover:text-[#2A2A2A] transition-colors">
                            <X className="w-6 h-6" />
                        </button>

                        {/* Calendar Strip */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-[#2A2A2A] text-lg">Select Date</h3>
                                <div className="text-sm text-gray-500 font-serif italic">
                                    {selectedDate.toLocaleDateString([], { month: 'long', year: 'numeric' })}
                                </div>
                            </div>

                            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                                {days.map((day) => {
                                    const isSelected = day.toDateString() === selectedDate.toDateString();
                                    return (
                                        <button
                                            key={day.toString()}
                                            onClick={() => selectDate(day)}
                                            className={`flex-shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-2xl border transition-all duration-300 ${isSelected
                                                ? 'bg-[#BFA078] border-[#BFA078] text-white shadow-lg shadow-[#BFA078]/20 ring-2 ring-[#BFA078] ring-offset-2'
                                                : 'bg-white border-gray-100 text-gray-400 hover:border-[#BFA078]/40 hover:text-[#BFA078]'
                                                }`}
                                        >
                                            <span className="text-xs font-bold uppercase tracking-widest mb-1">
                                                {day.toLocaleDateString([], { weekday: 'short' })}
                                            </span>
                                            <span className="text-2xl font-serif">
                                                {day.getDate()}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Provider Toggle (Visual Only) */}
                        <div className="mb-8 p-1 bg-gray-100/50 rounded-xl inline-flex relative">
                            <div className={`absolute top-1 bottom-1 w-1/2 bg-white rounded-lg shadow-sm transition-all duration-300 ${providerPreference === 'specific' ? 'left-1/2' : 'left-1'}`} />
                            <button
                                onClick={() => setProviderPreference('any')}
                                className={`relative z-10 px-4 py-2 text-sm font-medium transition-colors ${providerPreference === 'any' ? 'text-[#2A2A2A]' : 'text-gray-400'}`}
                            >
                                Any Provider
                            </button>
                            <button
                                onClick={() => setProviderPreference('specific')}
                                className={`relative z-10 px-4 py-2 text-sm font-medium transition-colors ${providerPreference === 'specific' ? 'text-[#2A2A2A]' : 'text-gray-400'}`}
                            >
                                Specific Provider
                            </button>
                        </div>

                        {/* Time Grid */}
                        <div className="space-y-6">
                            {morningSlots.length > 0 && (
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-[#BFA078]" /> Morning
                                    </h4>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {morningSlots.map(slot => (
                                            <TimeSlotBtn key={slot.id} slot={slot} selected={selectedSlot?.id === slot.id} onSelect={() => selectSlot(slot)} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {afternoonSlots.length > 0 && (
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-[#BFA078]" /> Afternoon
                                    </h4>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {afternoonSlots.map(slot => (
                                            <TimeSlotBtn key={slot.id} slot={slot} selected={selectedSlot?.id === slot.id} onSelect={() => selectSlot(slot)} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {eveningSlots.length > 0 && (
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-[#BFA078]" /> Evening
                                    </h4>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {eveningSlots.map(slot => (
                                            <TimeSlotBtn key={slot.id} slot={slot} selected={selectedSlot?.id === slot.id} onSelect={() => selectSlot(slot)} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Footer / CTA (Mobile Fixed, Desktop Static) */}
                    <div className="p-6 border-t border-gray-100 bg-white md:bg-transparent md:border-none md:absolute md:bottom-6 md:right-6 md:p-0 w-full md:w-auto z-20">
                        <a
                            href={checkoutUrl}
                            className={`flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 rounded-xl font-bold uppercase tracking-widest transition-all duration-300 ${selectedSlot
                                ? 'bg-[#BFA078] text-white hover:bg-[#A88C66] shadow-lg shadow-[#BFA078]/20 cursor-pointer'
                                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                }`}
                            onClick={(e) => !selectedSlot && e.preventDefault()}
                        >
                            <span>Confirm Booking</span>
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};

const TimeSlotBtn = ({ slot, selected, onSelect }: { slot: any, selected: boolean, onSelect: () => void }) => (
    <button
        onClick={onSelect}
        disabled={!slot.isAvailable}
        className={`py-2 px-1 rounded-lg text-sm font-medium transition-all duration-200 ${selected
            ? 'bg-[#2A2A2A] text-white ring-2 ring-[#2A2A2A] ring-offset-1'
            : slot.isAvailable
                ? 'bg-white border border-gray-200 text-gray-600 hover:border-[#BFA078] hover:text-[#BFA078]'
                : 'bg-gray-50 border border-transparent text-gray-300 cursor-not-allowed line-through decoration-1'
            }`}
    >
        {slot.time}
    </button>
);
