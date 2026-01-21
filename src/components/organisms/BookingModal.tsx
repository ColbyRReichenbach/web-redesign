import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronRight, Calendar as CalendarIcon, Clock, ChevronLeft, ArrowRight, User } from 'lucide-react';
import { useZenotiBooking } from '@/hooks/useZenotiBooking';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useLocation } from '@/context/LocationContext';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: any; // Using any to be flexible between legacy and new data types for now
    centerId: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, service, centerId }) => {
    if (!isOpen || !service) return null;

    const { addItem } = useCart();
    const { activeLocation } = useLocation(); // Get active location for name

    // Normalize Service Data
    const serviceId = service.id || service.Id;
    const serviceName = service.title || service.Name;
    // Default to Guest pricing if not provided
    const servicePrice = service.price || service.Price || 119.99;
    const serviceDuration = service.duration || service.Duration || 60;

    // Mock Providers
    const MOCK_PROVIDERS = [
        { id: '1', name: 'Sarah J.', tier: 'Master Therapist', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
        { id: '2', name: 'Michael C.', tier: 'Therapist', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
        { id: '3', name: 'Jessica L.', tier: 'Senior Therapist', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' },
        { id: '4', name: 'David K.', tier: 'Therapist', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' },
    ];

    const {
        selectedDate,
        selectedSlot,
        days,
        slots,
        selectDate,
        selectSlot,
        providerPreference,
        setProviderPreference
    } = useZenotiBooking(serviceId, centerId);

    const [selectedProvider, setSelectedProvider] = React.useState<any>(null);

    // Filter slots by time of day for better UI
    const morningSlots = slots.filter(s => s.date.getHours() < 12);
    const afternoonSlots = slots.filter(s => s.date.getHours() >= 12 && s.date.getHours() < 17);
    const eveningSlots = slots.filter(s => s.date.getHours() >= 17);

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

    const handleAddToCart = () => {
        if (!selectedSlot) return;

        addItem({
            type: 'service',
            title: serviceName,
            price: servicePrice,
            data: {
                serviceId,
                serviceName,
                date: selectedDate,
                time: selectedSlot.time,
                slotId: selectedSlot.id,
                locationId: centerId,
                locationName: activeLocation?.name || 'Massage Heights Retreat',
                provider: selectedProvider // detailed provider info
            }
        });

        onClose();
    };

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
                    className="relative w-full max-w-5xl bg-[#FDFBF7] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                >
                    {/* Left Panel: Summary */}
                    <div className="w-full md:w-1/3 bg-[#1C1C1E] text-white p-8 md:p-10 flex flex-col justify-between">
                        <div>
                            <button onClick={onClose} className="md:hidden absolute top-4 right-4 text-white/60 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>

                            <h2 className="text-3xl font-serif italic mb-8">Your Sanctuary Awaits</h2>

                            <div className="space-y-8">
                                <div>
                                    <p className="text-[#BFA078] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Service</p>
                                    <h3 className="text-xl font-medium mb-1">{serviceName}</h3>
                                    <p className="text-white/60 text-sm">{serviceDuration} Minutes • ${servicePrice}</p>
                                </div>

                                <div className="pt-8 border-t border-white/10">
                                    <p className="text-[#BFA078] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Date & Time</p>
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#BFA078]">
                                                <CalendarIcon className="w-4 h-4" />
                                            </div>
                                            <span className="text-lg">
                                                {selectedDate.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedSlot ? 'bg-white/10 text-[#BFA078]' : 'bg-white/5 text-white/20'}`}>
                                                <Clock className="w-4 h-4" />
                                            </div>
                                            <span className={`text-lg transition-all ${selectedSlot ? 'text-white' : 'text-white/30 italic'}`}>
                                                {selectedSlot ? selectedSlot.time : 'Select a time'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/10">
                                    <p className="text-[#BFA078] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Location</p>
                                    <p className="text-white text-sm font-medium leading-relaxed">
                                        {activeLocation?.name || 'Massage Heights Retreat'}
                                    </p>
                                    <p className="text-white/40 text-xs mt-1">
                                        {activeLocation?.address.street}, {activeLocation?.address.city}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Handoff Message (Desktop) */}
                        <div className="hidden md:block mt-8">
                            {selectedProvider && (
                                <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4">
                                    <img src={selectedProvider.image} alt={selectedProvider.name} className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <p className="text-xs text-[#BFA078] font-bold uppercase tracking-wider">Provider</p>
                                        <p className="text-sm font-medium">{selectedProvider.name}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Selection */}
                    <div className="w-full md:w-2/3 p-4 pt-12 md:p-10 md:pt-16 overflow-y-auto bg-white relative">
                        <button onClick={onClose} className="hidden md:block absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-[#2A2A2A] transition-colors z-20">
                            <X className="w-6 h-6" />
                        </button>

                        <div className="max-w-2xl mx-auto space-y-10">

                            {/* Calendar Strip */}
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-[#2A2A2A] text-lg">Select Date</h3>
                                    <div className="text-sm text-gray-500 font-serif italic">
                                        {selectedDate.toLocaleDateString([], { month: 'long', year: 'numeric' })}
                                    </div>
                                </div>

                                <div className="p-1 -m-1 overflow-visible"> {/* Wrapper to prevent ring cutoff */}
                                    <div className="flex gap-3 overflow-x-auto pb-4 px-2 scrollbar-hide -mx-2 pt-2"> {/* Added pt-2 for top ring */}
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
                                                    <span className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-80">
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
                            </div>

                            {/* Provider Selection */}
                            <div>
                                <h3 className="font-bold text-[#2A2A2A] text-lg mb-4">Select Provider</h3>
                                <div className="mb-6 p-1.5 bg-gray-100/80 rounded-full inline-flex relative w-full sm:w-auto min-w-[300px] shadow-inner">
                                    <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white rounded-full shadow-sm transition-all duration-300 ease-out ${providerPreference === 'specific' ? 'translate-x-[calc(100%+6px)]' : 'left-1.5'}`} />
                                    <button
                                        onClick={() => { setProviderPreference('any'); setSelectedProvider(null); }}
                                        className={`relative z-10 w-1/2 py-3 text-sm font-bold tracking-wide transition-colors duration-300 text-center rounded-full ${providerPreference === 'any' ? 'text-[#2A2A2A]' : 'text-gray-400 hover:text-gray-600'}`}
                                    >
                                        Any Provider
                                    </button>
                                    <button
                                        onClick={() => setProviderPreference('specific')}
                                        className={`relative z-10 w-1/2 py-3 text-sm font-bold tracking-wide transition-colors duration-300 text-center rounded-full ${providerPreference === 'specific' ? 'text-[#2A2A2A]' : 'text-gray-400 hover:text-gray-600'}`}
                                    >
                                        Specific Provider
                                    </button>
                                </div>

                                {/* Mock Provider List */}
                                <AnimatePresence>
                                    {providerPreference === 'specific' && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-2">
                                                {MOCK_PROVIDERS.map((provider) => (
                                                    <button
                                                        key={provider.id}
                                                        onClick={() => setSelectedProvider(provider)}
                                                        className={`p-3 rounded-2xl border transition-all text-center flex flex-col items-center gap-2 ${selectedProvider?.id === provider.id ? 'border-[#BFA078] bg-[#BFA078]/5 ring-1 ring-[#BFA078]' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
                                                    >
                                                        <img src={provider.image} alt={provider.name} className="w-12 h-12 rounded-full object-cover" />
                                                        <div>
                                                            <p className="text-sm font-bold text-[#2A2A2A]">{provider.name}</p>
                                                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">{provider.tier}</p>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Time Grid */}
                            <div className="pb-24">
                                <h3 className="font-bold text-[#2A2A2A] text-lg mb-6">Available Times</h3>
                                <div className="space-y-8">
                                    {morningSlots.length > 0 && (
                                        <div>
                                            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#BFA078]" /> Morning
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
                                            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#BFA078]" /> Afternoon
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
                                            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#BFA078]" /> Evening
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
                        </div>

                        {/* Footer / CTA (Fixed at bottom right) */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100/50 backdrop-blur-sm bg-white/90">
                            <div className="max-w-2xl mx-auto flex items-center justify-between">
                                <div className="hidden md:block">
                                    <p className="text-xs text-gray-400">Total Due Today</p>
                                    <p className="text-xl font-serif font-bold text-[#2A2A2A]">${servicePrice.toFixed(2)}</p>
                                </div>
                                <button
                                    onClick={handleAddToCart}
                                    disabled={!selectedSlot}
                                    className={`flex items-center justify-center gap-2 w-full md:w-auto px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all duration-300 text-xs shadow-xl ${selectedSlot
                                        ? 'bg-[#BFA078] text-white hover:bg-[#A88C66] shadow-[#BFA078]/30 hover:shadow-[#BFA078]/40 transform hover:-translate-y-0.5'
                                        : 'bg-gray-100 text-gray-300 cursor-not-allowed shadow-none'
                                        }`}
                                >
                                    <span>Add to Cart</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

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
        className={`py-3 px-2 rounded-xl text-xs font-bold tracking-widest transition-all duration-200 ${selected
            ? 'bg-[#2A2A2A] text-white ring-2 ring-[#2A2A2A] ring-offset-2'
            : slot.isAvailable
                ? 'bg-white border border-gray-200 text-gray-600 hover:border-[#BFA078] hover:text-[#BFA078] hover:shadow-md'
                : 'bg-gray-50 border border-transparent text-gray-300 cursor-not-allowed line-through decoration-1 opacity-50'
            }`}
    >
        {slot.time}
    </button>
);
