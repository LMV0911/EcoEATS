'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ClientView from '@/components/ClientView';
import { RestaurantHeader } from '@/components/restaurant/RestaurantHeader';
import { ReviewCard } from '@/components/restaurant/ReviewCard';

interface Restaurant {
    id: string;
    name: string;
    cuisineType?: string;
    imageUrl?: string;
    rating?: number;
    preparationTimeAvgMin?: number;
    addressString?: string;
}

interface Review {
    id: string;
    rating: number;
    comment: string;
    email?: string;
    created_at: string;
    first_name?: string;
    last_name?: string;
}

export default function RestaurantDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:3001/api/restaurants/${slug}`)
            .then(res => {
                if (!res.ok) throw new Error('Restaurant non trouvé');
                return res.json();
            })
            .then(data => {
                setRestaurant(data);
                setLoading(false);
                if (data.name) {
                    document.title = `${data.name} | EcoEATS`;
                }
                
                // Fetch reviews using the real ID
                fetch(`http://localhost:3001/api/restaurants/${data.id}/reviews`)
                    .then(res => res.json())
                    .then(reviewsData => setReviews(reviewsData))
                    .catch(err => console.error('Error fetching reviews:', err));
            })
            .catch(err => {
                console.error('Error fetching restaurant:', err);
                setLoading(false);
            });
    }, [slug]);

    if (loading) return <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center font-black uppercase tracking-widest">Chargement...</div>;
    if (!restaurant) return <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center font-black uppercase tracking-widest">Restaurant non trouvé</div>;

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            
            <RestaurantHeader restaurant={restaurant} />

            <main className="py-12">
                <ClientView restaurantId={restaurant.id} />

                {/* Avis Section */}
                <div className="max-w-7xl mx-auto px-6 mt-24">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Avis des clients</h2>
                            <p className="text-white/40">Ce que les gens disent de {restaurant.name}</p>
                        </div>
                        <div className="flex items-center gap-2 text-3xl font-black text-yellow-400">
                            <Star fill="currentColor" size={32} /> {restaurant.rating || 'N/A'}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reviews.length > 0 ? (
                            reviews.map((rev, idx) => (
                                <ReviewCard key={idx} review={rev} />
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center bg-white/5 border border-dashed border-white/10 rounded-4xl">
                                <p className="text-white/40 font-bold uppercase tracking-widest">Aucun avis pour le moment</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
