'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Lock, ShieldCheck, X, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => Promise<void>;
    amount: number;
}

export default function PaymentModal({ isOpen, onClose, onSuccess, amount }: PaymentModalProps) {
    const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');

    const handlePay = async () => {
        setStep('processing');
        
        // Simule un délai de traitement Stripe
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        try {
            await onSuccess();
            setStep('success');
            setTimeout(() => {
                onClose();
                setStep('form');
            }, 2000);
        } catch (err) {
            console.error(err);
            alert("Erreur lors du paiement");
            setStep('form');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-md bg-[#1a1a1a] border border-white/10 rounded-4xl shadow-2xl overflow-hidden"
                    >
                        {step === 'form' && (
                            <div className="p-8">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="flex items-center gap-2 text-white/40">
                                        <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
                                            <CreditCard size={18} />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-widest">Stripe Secure</span>
                                    </div>
                                    <button onClick={onClose} title="Fermer" className="text-white/20 hover:text-white transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <div className="mb-8">
                                    <h2 className="text-3xl font-black text-white tracking-tighter mb-1">Finaliser le paiement</h2>
                                    <p className="text-white/40 text-sm">Montant total à régler : <span className="text-emerald-400 font-bold">{amount.toFixed(2)}€</span></p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase text-white/40 ml-1">Numéro de carte</label>
                                        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-mono flex items-center justify-between">
                                            <span>4242 4242 4242 4242</span>
                                            <div className="flex gap-1">
                                                <div className="w-6 h-4 bg-blue-500/20 rounded-sm" />
                                                <div className="w-6 h-4 bg-orange-500/20 rounded-sm" />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase text-white/40 ml-1">Expiration</label>
                                            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-mono">
                                                12 / 26
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase text-white/40 ml-1">CVC</label>
                                            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-mono">
                                                ***
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button 
                                    onClick={handlePay}
                                    className="w-full mt-10 bg-white text-black py-5 rounded-2xl font-black text-lg hover:bg-white/90 transition-all shadow-xl shadow-white/5"
                                >
                                    Payer {amount.toFixed(2)}€
                                </button>

                                <div className="mt-6 flex items-center justify-center gap-4 text-white/20 text-[10px] font-black uppercase tracking-widest">
                                    <div className="flex items-center gap-1"><Lock size={12} /> SSL</div>
                                    <div className="flex items-center gap-1"><ShieldCheck size={12} /> PCI-DSS</div>
                                </div>
                            </div>
                        )}

                        {step === 'processing' && (
                            <div className="p-16 flex flex-col items-center justify-center text-center">
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="text-blue-400 mb-6"
                                >
                                    <Loader2 size={48} />
                                </motion.div>
                                <h3 className="text-2xl font-black text-white mb-2">Traitement sécurisé</h3>
                                <p className="text-white/40 text-sm">Veuillez ne pas fermer cette fenêtre...</p>
                            </div>
                        )}

                        {step === 'success' && (
                            <div className="p-16 flex flex-col items-center justify-center text-center">
                                <motion.div 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-black mb-6 shadow-2xl shadow-emerald-500/20"
                                >
                                    <ShieldCheck size={40} />
                                </motion.div>
                                <h3 className="text-2xl font-black text-white mb-2">Paiement validé</h3>
                                <p className="text-white/40 text-sm">Votre commande est en préparation !</p>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
