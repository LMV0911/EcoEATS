import React from 'react';
import { motion } from 'framer-motion';
import { Search, Leaf } from 'lucide-react';

interface HomeHeroProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ searchQuery, setSearchQuery }) => {
    return (
        <div className="relative pt-20 pb-32 overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <Leaf size={14} fill="currentColor" /> Nouveau : Livraison 100% Éco-responsable
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-tight">
                        Goutez à la <br /> <span className="text-emerald-500 italic">Différence.</span>
                    </h1>
                    <p className="text-white/40 text-xl max-w-2xl mx-auto mb-10">
                        Commandez dans les meilleurs restaurants locaux engagés pour la planète.
                    </p>

                    <div className="max-w-2xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-linear-to-r from-emerald-600 to-blue-600 rounded-4xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative flex bg-[#111] rounded-4xl p-2 border border-white/10">
                            <div className="flex-1 relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={24} />
                                <input 
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Votre adresse ou plat préféré..."
                                    className="w-full bg-transparent py-6 pl-16 pr-4 text-white text-lg outline-none"
                                />
                            </div>
                            <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 rounded-4xl font-black transition-all shadow-xl">
                                RECHERCHER
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
