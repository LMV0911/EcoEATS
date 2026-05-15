'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, Bell, Shield, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="max-w-4xl mx-auto px-6 py-12">
                <div className="bg-white/5 border border-white/10 rounded-4xl overflow-hidden shadow-2xl">
                    {/* Banner */}
                    <div className="h-32 bg-linear-to-r from-blue-600 to-emerald-600" />
                    
                    <div className="px-8 pb-8">
                        {/* Avatar & Info */}
                        <div className="relative -mt-12 mb-8 flex flex-col md:flex-row items-end gap-6">
                            <div className="w-32 h-32 bg-[#050505] rounded-4xl p-2">
                                <div className="w-full h-full bg-white/10 rounded-4xl flex items-center justify-center text-4xl font-black text-white">
                                    {user?.name?.[0].toUpperCase()}
                                </div>
                            </div>
                            <div className="flex-1 pb-2">
                                <h1 className="text-3xl font-black text-white tracking-tighter">{user?.name}</h1>
                                <p className="text-white/40 text-sm">{user?.email}</p>
                            </div>
                            <button className="bg-white text-black px-6 py-3 rounded-2xl font-bold text-sm hover:bg-white/90 transition-all mb-2">
                                Modifier Profil
                            </button>
                        </div>

                        {/* Settings Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { label: 'Adresses enregistrées', icon: MapPin, desc: '2 adresses configurées' },
                                { label: 'Moyens de paiement', icon: CreditCard, desc: 'Visa se terminant par 4242' },
                                { label: 'Notifications', icon: Bell, desc: 'Push, Email activés' },
                                { label: 'Sécurité', icon: Shield, desc: 'Mot de passe modifié il y a 3 mois' },
                            ].map((item, i) => (
                                <motion.button 
                                    key={i}
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-3xl text-left hover:border-white/20 transition-all"
                                >
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white/60">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <div className="text-white font-bold">{item.label}</div>
                                        <div className="text-white/40 text-xs">{item.desc}</div>
                                    </div>
                                </motion.button>
                            ))}
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/5">
                            <button 
                                onClick={() => logout()}
                                className="flex items-center gap-2 text-red-400 font-bold hover:bg-red-400/10 px-6 py-3 rounded-2xl transition-all"
                            >
                                <LogOut size={20} /> Se déconnecter de tous les appareils
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
