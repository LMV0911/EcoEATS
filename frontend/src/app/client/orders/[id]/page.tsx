'use client';

import Navbar from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect, use } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Package } from 'lucide-react';
import Link from 'next/link';
import { OrderItemsList } from '@/components/client/OrderItemsList';
import { OrderReviewForm } from '@/components/client/OrderReviewForm';
import { OrderDeliveryInfo } from '@/components/client/OrderDeliveryInfo';

interface OrderItem {
    id: string;
    itemNameSnapshot: string;
    quantity: number;
    unitPriceSnapshot: number;
    lineTotal: number;
}

interface Order {
    id: string;
    restaurantId: string;
    restaurantName?: string;
    restaurantAddress?: string;
    deliveryAddress?: string;
    status: string;
    createdAt?: string;
    placedAt?: string;
    subtotal: number;
    deliveryFee: number;
    serviceFee: number;
    totalAmount: number;
    items?: OrderItem[];
    customerId?: string;
    clientId?: string;
    serialNumber?: string;
    hasReview?: boolean;
}

export default function OrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);
    const { user } = useAuth();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [isReviewSubmitted, setIsReviewSubmitted] = useState(false);
    const [hoveredRating, setHoveredRating] = useState(0);

    useEffect(() => {
        if (!user) return;
        const token = localStorage.getItem('ecoeats-token');
        fetch(`http://localhost:3001/api/orders/${unwrappedParams.id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(async res => {
                if (!res.ok) {
                    const errorData = await res.json().catch(() => ({}));
                    throw new Error(errorData.error || `Erreur serveur (${res.status})`);
                }
                return res.json();
            })
            .then(data => {
                if (data.customerId !== user.id && data.clientId !== user.id) {
                    throw new Error('Accès refusé : Cette commande ne vous appartient pas');
                }
                setOrder(data);
                if (data.hasReview) setIsReviewSubmitted(true);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [unwrappedParams.id, user]);

    const handleRate = async () => {
        if (rating === 0) return;
        try {
            const token = localStorage.getItem('ecoeats-token');
            await fetch('http://localhost:3001/api/reviews', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    orderId: order?.id,
                    restaurantId: order?.restaurantId,
                    rating,
                    comment
                })
            });
            setIsReviewSubmitted(true);
        } catch {
            setError("Impossible d'envoyer l'avis");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-white/40 font-black uppercase tracking-widest">Chargement...</div>
                </div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="min-h-screen bg-[#050505] flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center gap-4">
                    <div className="text-red-400 font-black uppercase tracking-widest bg-red-400/10 px-6 py-4 rounded-2xl border border-red-400/20">
                        {error || "Commande introuvable"}
                    </div>
                    <Link href="/client/orders" className="text-emerald-500 hover:text-emerald-400 font-bold transition-colors">
                        Retour à mes commandes
                    </Link>
                </div>
            </div>
        );
    }

    const orderDate = order.placedAt || order.createdAt;

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="max-w-3xl mx-auto px-6 py-12">
                <Link href="/client/orders" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors font-bold mb-8">
                    <ArrowLeft size={18} /> Retour
                </Link>

                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tighter">Commande #{order.serialNumber || order.id}</h1>
                        <p className="text-white/40 mt-1">
                            {orderDate ? new Date(orderDate).toLocaleString() : 'Date inconnue'}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        {order.status === 'delivered' ? (
                            <span className="flex items-center gap-1 text-sm font-black uppercase text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-xl border border-emerald-400/20">
                                <CheckCircle2 size={16} /> Livrée
                            </span>
                        ) : order.status === 'cancelled' ? (
                            <span className="flex items-center gap-1 text-sm font-black uppercase text-red-400 bg-red-400/10 px-3 py-1.5 rounded-xl border border-red-400/20">
                                <Clock size={16} /> Annulée
                            </span>
                        ) : (
                            <span className="flex items-center gap-1 text-sm font-black uppercase text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-xl border border-blue-400/20">
                                <Package size={16} /> En cours ({order.status})
                            </span>
                        )}
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <OrderItemsList items={order.items} />

                        {order.status === 'delivered' && (
                            <OrderReviewForm 
                                rating={rating}
                                setRating={setRating}
                                comment={comment}
                                setComment={setComment}
                                isReviewSubmitted={isReviewSubmitted}
                                handleRate={handleRate}
                                hoveredRating={hoveredRating}
                                setHoveredRating={setHoveredRating}
                            />
                        )}

                        <OrderDeliveryInfo order={order} />
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-4xl sticky top-24">
                            <h2 className="text-lg font-bold text-white mb-4">Total</h2>
                            <div className="space-y-3 text-sm text-white/70 border-b border-white/10 pb-4 mb-4">
                                <div className="flex justify-between">
                                    <span>Sous-total</span>
                                    <span>{(order.subtotal || 0).toFixed(2)}€</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Frais de livraison</span>
                                    <span>{(order.deliveryFee || 0).toFixed(2)}€</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-white">Total payé</span>
                                <span className="text-2xl font-black text-emerald-400">{(order.totalAmount || 0).toFixed(2)}€</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
