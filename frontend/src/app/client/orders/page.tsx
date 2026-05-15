'use client';

import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight, CheckCircle2, Clock, Package } from 'lucide-react';
import Link from 'next/link';

import { useState, useEffect } from 'react';

interface OrderItem {
    dishId: string;
    quantity: number;
}

interface Order {
    id: string;
    restaurantId: string;
    totalPrice: number;
    status: string;
    createdAt: string;
    items?: OrderItem[];
    restaurantName?: string;
    totalAmount?: number;
    customerId?: string;
    clientId?: string;
    serialNumber?: string;
    restaurantImageUrl?: string;
}

export default function ClientOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

    const { user } = useAuth();

    useEffect(() => {
        if (!user) return;
        const token = localStorage.getItem('ecoeats-token');
        fetch(`http://localhost:3001/api/users/${user.id}/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                setOrders(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [user]);

    const filteredOrders = orders.filter(o => !selectedStatus || o.status === selectedStatus);

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="max-w-4xl mx-auto px-6 py-12">
                <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
                        <ShoppingBag size={24} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tighter">Mes Commandes</h1>
                        <p className="text-white/40">Retrouvez l&apos;historique de vos festins.</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-8">
                    <button 
                        onClick={() => setSelectedStatus(null)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${!selectedStatus ? 'bg-blue-500 text-white' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
                    >
                        Toutes
                    </button>
                    {[
                        { id: 'paid', label: 'Payées' },
                        { id: 'preparing', label: 'En préparation' },
                        { id: 'ready', label: 'Prêtes' },
                        { id: 'picked_up', label: 'En livraison' },
                        { id: 'delivered', label: 'Livrées' },
                    ].map(status => (
                        <button 
                            key={status.id}
                            onClick={() => setSelectedStatus(status.id)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedStatus === status.id ? 'bg-blue-500 text-white' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
                        >
                            {status.label}
                        </button>
                    ))}
                </div>

                <div className="space-y-6">
                    {loading ? (
                        <div className="text-white/40 text-center py-20 font-black uppercase tracking-widest">Chargement de vos commandes...</div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="text-white/40 text-center py-20 font-black uppercase tracking-widest border border-dashed border-white/10 rounded-3xl">
                            Aucune commande dans cette catégorie
                        </div>
                    ) : (
                        filteredOrders.map((order, i) => (
                            <motion.div 
                                key={order.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 border border-white/10 p-6 rounded-4xl hover:bg-white/10 transition-all group"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center overflow-hidden relative">
                                            <Image 
                                                src={order.restaurantImageUrl || "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=100"} 
                                                alt="Restaurant" 
                                                fill
                                                sizes="56px"
                                                className="object-cover" 
                                            />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                                {order.restaurantName || `Restaurant ${order.restaurantId}`}
                                                <span className="ml-2 text-xs font-normal text-white/20">#{order.serialNumber || order.id}</span>
                                            </h2>
                                            <p className="text-white/40 text-xs mt-1">
                                                {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Date inconnue'} • {order.items?.length || 0} article(s)
                                            </p>
                                            <div className="flex items-center gap-2 mt-3">
                                                {order.status === 'delivered' ? (
                                                    <span className="flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                                                        <CheckCircle2 size={12} /> Livré
                                                    </span>
                                                ) : order.status === 'cancelled' ? (
                                                    <span className="flex items-center gap-1 text-[10px] font-black uppercase text-red-400 bg-red-400/10 px-2 py-1 rounded-md">
                                                        <Clock size={12} /> Annulé
                                                    </span>
                                                ) : (
                                                    <span className="flex items-center gap-1 text-[10px] font-black uppercase text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md">
                                                        <Package size={12} /> {
                                                            order.status === 'paid' ? 'Payé' :
                                                            order.status === 'preparing' ? 'En préparation' :
                                                            order.status === 'ready' ? 'Prêt' :
                                                            order.status === 'picked_up' ? 'En cours de livraison' :
                                                            order.status
                                                        }
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-black text-white">{(order.totalAmount || order.totalPrice || 0).toFixed(2)}€</div>
                                        <Link href={`/client/orders/${order.id}`} className="inline-flex items-center gap-1 text-xs text-white/20 group-hover:text-white transition-colors mt-4">
                                            Détails <ChevronRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}
